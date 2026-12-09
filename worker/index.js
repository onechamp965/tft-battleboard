const riot = 'https://teamfighttactics.leagueoflegends.com';
const locales = ['ko-kr','en-us'];
const patchPath = /^\/(ko-kr|en-us)\/news\/game-updates\/teamfight-tactics-patch-(\d+)-(\d+)([a-z]?)\/?$/i;
const cacheSeconds = 300;
const monthNames = 'january february march april may june july august september october november december'.split(' ');
const categoryNames = {traits:'특성', units:'챔피언', augments:'증강체', items:'아이템', fixes:'버그 수정', systems:'게임 체계', balance:'밸런스'};
const compareVersion = (a,b) => a.major-b.major || a.minor-b.minor || a.suffix.localeCompare(b.suffix);
const clean = text => text.replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();

async function fetchRiot(path) {
  const response = await fetch(new URL(path,riot), {
    headers:{accept:'text/html'},
    signal:AbortSignal.timeout(8500),
  });
  if (!response.ok) throw Error(`Riot returned ${response.status}`);
  return response;
}

async function latestVersion(locale) {
  const versions = [];
  const response = await fetchRiot(`/${locale}/news/game-updates/`);
  const parser = new HTMLRewriter().on('a[href*="/news/game-updates/teamfight-tactics-patch-"]',{
    element(link) {
      const url = new URL(link.getAttribute('href'),riot);
      const match = url.pathname.match(patchPath);
      if (url.origin !== riot || !match || match[1] !== locale) return;
      versions.push({major:Number(match[2]),minor:Number(match[3]),suffix:match[4].toLowerCase()});
    },
  });
  await parser.transform(response).arrayBuffer();
  return versions.sort(compareVersion).at(-1);
}

function parseDate(text, published) {
  const korean = text.match(/^(\d{1,2})월\s*(\d{1,2})일$/);
  const english = text.match(/^([a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?$/i);
  const month = korean ? Number(korean[1])-1 : english ? monthNames.indexOf(english[1].toLowerCase()) : -1;
  const day = Number((korean || english)?.[2]);
  if (month < 0 || month > 11 || !day || day > 31) return null;
  const release = new Date(published);
  let year = release.getUTCFullYear();
  if (month - release.getUTCMonth() < -6) year++;
  if (month - release.getUTCMonth() > 6) year--;
  const date = new Date(Date.UTC(year,month,day));
  return date.getUTCMonth() === month ? date.toISOString().slice(0,10) : null;
}

function categoryFor(heading) {
  if (/버그|bug fix/i.test(heading)) return 'fixes';
  if (/증강|augment/i.test(heading)) return 'augments';
  if (/아이템|\bitems?\b/i.test(heading)) return 'items';
  if (/특성|\btraits?\b/i.test(heading)) return 'traits';
  if (/챔피언|유닛|\bunits?\b|champions?/i.test(heading)) return 'units';
  if (/밸런스|balance/i.test(heading)) return 'balance';
  if (/체계|system|encounters?|레벨/i.test(heading)) return 'systems';
  return '';
}

function factsFor(rows) {
  const categories = new Map();
  let section = '';
  for (const line of rows) {
    if (line.kind === 'heading') {
      section = categoryFor(line.value);
      continue;
    }
    if (line.kind !== 'item' || !section || !line.value ||
        (line.children && !/[:：]|→|>>>/.test(line.value))) continue;
    const group = categories.get(section) || {label:categoryNames[section],count:0,examples:[]};
    group.count++;
    const transition = line.value.match(/([\d.,%/]+(?:\s*[\d.,%/]+)?)\s*(?:→|>{2,})\s*([\d.,%/]+(?:\s*[\d.,%/]+)?)/);
    if (transition && section !== 'fixes' && group.examples.length < 3) {
      const prefix = clean(line.value.slice(0,transition.index).replace(/[:：]\s*$/,''));
      const name = clean(line.parent?.value || prefix.split(/[:：(]/)[0]);
      if (name && name.length <= 36 && !/[→>]/.test(name)) {
        const metric = metricLabel(prefix);
        group.examples.push({name,metric,from:clean(transition[1]),to:clean(transition[2])});
      }
    }
    categories.set(section,group);
  }
  return Array.from(categories.values());
}

function metricLabel(text) {
  const choices = [
    [/명성.*필요|fame needed/i,'필요 명성'], [/명성|fame/i,'명성'],
    [/피해 감소|damage reduction/i,'피해 감소'], [/보호막|shield/i,'보호막'],
    [/방어구 관통|armor pen/i,'방어구 관통'], [/공격 속도|attack speed/i,'공격 속도'],
    [/최대 마나|total mana/i,'최대 마나'], [/마나|\bmana\b/i,'마나'],
    [/체력 회복|\bheal(?:ing)?\b/i,'회복'], [/체력|\bhealth\b|\bhp\b/i,'체력'],
    [/데시벨|decibels/i,'데시벨'], [/피해량|\bdamage\b/i,'피해량'],
    [/공격력|\bad\b/i,'공격력'], [/주문력|\bap\b/i,'주문력'],
    [/확률|chance/i,'확률'], [/지속 시간|duration/i,'지속 시간'],
  ];
  return choices.find(([pattern]) => pattern.test(text))?.[1] || '';
}

async function fetchArticle(locale,version) {
  const url = `/${locale}/news/game-updates/teamfight-tactics-patch-${version.major}-${version.minor}${version.suffix}/`;
  const response = await fetchRiot(url);
  let published = '';
  const lines = [];
  const stack = [];
  const capture = kind => ({
    element(el) {
      const parent = stack.at(-1);
      const line = {kind,parent,value:'',children:0};
      if (parent && kind === 'item') parent.children++;
      lines.push(line);
      stack.push(line);
      el.onEndTag(() => { stack.pop(); });
    },
  });
  const content = 'main [data-testid="rich-text-html"]';
  const parser = new HTMLRewriter()
    .on('main time[datetime]',{element(time){ published ||= time.getAttribute('datetime'); }})
    .on('main [data-testid="character-ability-title"]',capture('date'))
    .on('main [data-testid="bladeheader"] [data-testid="title"]',capture('heading'))
    .on(`${content} h2`,capture('heading')).on(`${content} h3`,capture('heading'))
    .on(`${content} h4`,capture('heading')).on(`${content} li`,capture('item'))
    .onDocument({text(chunk){ const line = stack.at(-1); if (line) line.value += chunk.text; }});
  await parser.transform(response).arrayBuffer();
  if (!Number.isFinite(Date.parse(published)) || !lines.length) throw Error('Patch note structure unavailable');
  const releases = new Map();
  const dateOfRelease = published.slice(0,10);
  let date = dateOfRelease;
  for (const line of lines) {
    line.value = clean(line.value);
    if (line.kind === 'date') {
      date = parseDate(line.value,published) || dateOfRelease;
      continue;
    }
    const entries = releases.get(date) || [];
    entries.push(line);
    releases.set(date,entries);
  }
  const updates = [...releases].map(([date,entries]) => ({date,groups:factsFor(entries)}))
    .filter(entry => entry.groups.length).sort((a,b) => b.date.localeCompare(a.date));
  if (!updates.length) throw Error('Patch note changes unavailable');
  return {locale,url:riot+url,updates};
}

async function refreshPatchNotes() {
  const index = await Promise.allSettled(locales.map(latestVersion));
  const version = index.flatMap(result => result.status === 'fulfilled' && result.value ? [result.value] : []).sort(compareVersion).at(-1);
  if (!version) throw Error('No official patch listed');
  const articles = await Promise.allSettled(locales.map(locale => fetchArticle(locale,version)));
  const available = articles.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
  if (!available.length) throw Error('No official patch notes available');
  const korean = available.find(article => article.locale === 'ko-kr');
  const english = available.find(article => article.locale === 'en-us');
  const byDate = new Map();
  for (const article of [english,korean].filter(Boolean)) {
    for (const update of article.updates) byDate.set(update.date,{...update,locale:article.locale,url:article.url});
  }
  const label = `${version.major}.${version.minor}${version.suffix}`;
  const updates = [...byDate.values()].sort((a,b) => b.date.localeCompare(a.date)).slice(0,5);
  return {version:label,checkedAt:new Date().toISOString(),updates,koreanUrl:korean?.url || null};
}

async function patchResponse(request,ctx) {
  const key = new Request(new URL('/api/patch-notes',request.url));
  const cache = globalThis.caches?.default;
  const hit = await cache?.match(key).catch(() => null);
  if (hit) return hit;
  try {
    const data = await refreshPatchNotes();
    const response = Response.json(data,{headers:{'cache-control':`public, max-age=${cacheSeconds}`}});
    if (cache) ctx.waitUntil(cache.put(key,response.clone()).catch(() => {}));
    return response;
  } catch {
    return Response.json({error:'공식 패치 노트를 확인할 수 없습니다.'},{status:502,headers:{'cache-control':'no-store'}});
  }
}

export default {
  async fetch(request,env,ctx) {
    const path = new URL(request.url).pathname;
    if (['/api/google/challenge','/api/google/login','/api/google/logout'].includes(path)) return googleAuth(request,env,path);
    if (path === '/api/account' || path === '/api/my-builds') return accountFetch(request,env,path);
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{allow:'GET, HEAD'}});
    let response;
    if (path === '/api/patch-notes') response = await patchResponse(request,ctx);
    else {
      const asset = siteAssets[path === '/' ? '/index.html' : path];
      response = !Object.hasOwn(siteAssets,path === '/' ? '/index.html' : path)
        ? new Response('Not found',{status:404})
        : new Response(Uint8Array.from(atob(asset.base64),char => char.charCodeAt(0)),{
          headers:{'content-type':asset.type,'cache-control':'no-cache',...(path === '/' || path === '/index.html' ? {'cross-origin-opener-policy':'same-origin-allow-popups'} : {})},
        });
    }
    return request.method === 'HEAD' ? new Response(null,{status:response.status,headers:response.headers}) : response;
  },
};
