const $ = (selector, root = document) => root.querySelector(selector);
const palette = {1:'#aeb6b1', 2:'#80dd91', 3:'#70b9ff', 4:'#e88adf', 5:'#ffce67', 6:'#f88c78', 7:'#c79bff'};
const traitColors = {bronze:'#d2a580', silver:'#cedadc', gold:'#ffd36d', prismatic:'#adc8ff', unique:'#d8afec'};
const itemFilters = {core:'완성 아이템',emblem:'상징',artifact:'유물',radiant:'찬란한 아이템',synergy:'특성 아이템',component:'기본 아이템',support:'지원 아이템',misc:'기타'};
const augmentFilters = {all:'전체',silver:'실버',gold:'골드',prismatic:'프리즘'};
const spellRoles = {APCaster:'마법 주문술사',ADCaster:'물리 주문술사',APCarry:'마법 딜러',ADCarry:'물리 딜러',APTank:'마법 탱커',ADTank:'물리 탱커',APFighter:'마법 전사',ADFighter:'물리 전사',APReaper:'마법 암살자',ADReaper:'물리 암살자',APSpecialist:'마법 전문가',ADSpecialist:'물리 전문가'};
const storageKey = 'tft-battleboard-set19-v1';
const plansStorageKey = 'tft-battleboard-plans-set19-v1';
const folders = {reroll:'리롤덱', value:'밸류덱'};
const deckTypes = {ap:'AP', ad:'AD', mixed:'혼합'};
const escape = (value = '') => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
const normalize = value => String(value || '').toLowerCase().normalize('NFKC').replace(/[\s._/·-]/g, '');
const instruments = [
  {bongos:'봉고', maracas:'마라카스', rainstick:'레인스틱'},
  {ukulele:'우쿨렐레', panflute:'팬플루트', steeldrums:'스틸 드럼'},
];
const defaultInstruments = ['bongos','ukulele'];
const summonArt = name => `./assets/summons/${name}.png`;
const emptyState = () => ({ board: Array(28).fill(null), augments: [], level:8, extras:{}, instruments:[...defaultInstruments] });
const smeechId = 'DA_Smeech19';
const summonTypes = {
  idol:{name:'지옥의 우상',trait:'DA_DemonVision19',row:0},
  instrument:{name:'비치 팝 악기',trait:'DA_OceanSong19',row:3},
  spotlight:{name:'스포트라이트',trait:'DA_Manager19',row:2,overlay:true},
  clone:{name:'라칸 분신',trait:'DA_Rakan19_UniqueTrait',row:1},
};
// 챔피언별 추천 증강체 맵핑
const augmentRecommendationsByChampion = {
  'DA_19_Ahri': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_AkaliKDA19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Akali_TrueDamage19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Alistar19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Alune19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Amumu19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Annie19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Aphelios19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Ashe19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Aurora19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Bard19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_BaronNashor19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Braum19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Briar19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Camille19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_DrMundo19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Draven19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Ekko19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Elise19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Evelynn19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Ezreal19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Galio19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Garen19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Gnar19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Gragas19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Graves19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Gwen19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Illaoi19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Janna19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Jax19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Jhin19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Jinx19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_KSante19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Kaisa19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Karthus19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Katarina19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Kayle19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Kayn19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Kennen19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Kobuko19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_LeeSin19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Leona19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Lillia19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Locke19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Lucian19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Lulu19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Lux19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Malzahar19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Mel19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_MissFortune19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Mordekaiser19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Nasus19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Neeko19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Nidalee19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Nunu19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Olaf19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Pyke19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Qiyana19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Rakan19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Rell19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_RenataGlasc19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Renekton19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Samira19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Senna19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Seraphine19_Indie': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Sett19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Shyvana19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Smeech19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Sona19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Swain19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Syndra19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Taliyah19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Taric19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Teemo19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Thresh19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Tibbers19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Tristana19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_TwistedFate19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Varus19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Vayne19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Vi19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Viego19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Vladimir19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Wukong19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Xayah19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Yasuo19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Yone19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Yorick19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Yunara19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Yuumi19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
  'DA_Zac19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_HeavyStrike'],
  'DA_Zeri19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_GoldenTouchAugment'],
  'DA_Ziggs19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Zoe19': ['DA_ManaDevice', 'DA_EarlyGoldAugment', 'DA_TomeOfTraits'],
};

// 특성별 추천 증강체
const augmentRecommendationsByTrait = {
  'DA_KDA19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'],
  'DA_Vastaya19': ['DA_ManaDevice', 'DA_EarlyGoldAugment'],
  'DA_Ocean19': ['DA_HeavyStrike', 'DA_MoneyPlanter'],
  'DA_Rework19': ['DA_EarlyGoldAugment', 'DA_MoneyPlanter'],
  'DA_Redeemer19': ['DA_ManaDevice', 'DA_EarlyGoldAugment'],
};

// 공통 추천 증강체 (모든 조합)
const universalAugments = ['DA_EarlyGoldAugment', 'DA_MoneyPlanter', 'DA_TomeOfTraits'];

const unlockExample = ['DA_KSante19','DA_Swain19','DA_Locke19','DA_Yunara19','DA_Illaoi19','DA_Braum19','DA_Mel19','DA_Nasus19','DA_Olaf19'];
const tooltip = $('#tooltip');
const dialog = $('#dialog');
let data,

let meta = {}; // 메타 데이터 (통계, 추천 아이템 등)

async function loadMetaData() {
  try {
    const response = await fetch('./meta.json');
    if (response.ok) {
      meta = await response.json();
      console.log('메타 데이터 로드 완료:', meta);
    }
  } catch (error) {
    console.warn('메타 데이터 로드 실패:', error);
  }
}

function getChampionStats(championId) {
  return meta.champions?.[championId] || null;
}

function getChampionTopItems(championId) {
  const stats = getChampionStats(championId);
  return stats?.top_items?.map(ti => ti.item) || [];
}

function renderChampionStats(championId) {
  const stats = getChampionStats(championId);
  if (!stats) return '';
  
  return `<div class="champion-stats">
    <div class="stat-row"><strong>픽률:</strong> ${stats.pick_rate}%</div>
    <div class="stat-row"><strong>승률:</strong> ${stats.win_rate}%</div>
    <div class="stat-row"><strong>티어:</strong> <span class="tier-${stats.tier.toLowerCase()}">${stats.tier}</span></div>
  </div>`;
}

 state, selected = null, pendingItem = null, dragging = null, guide = false;
let activeTab = 'champions', activeView = 'builds', selectedSummon = null;
const buildStarters = ['Gnar','Taric','Zoe','Ashe','Renekton','Viego','Olaf'];
let buildStarter = 'Gnar', buildFilter = 'all', buildRouteId = 'vayne';
let ownedMaterials = new Map();
const buildRoutes = [
  {id:'vayne',name:'락 베인',folder:'value',type:'ad',carry:'Vayne',starts:['Gnar','Olaf'],
    tank:'Galio',items:[[['GuinsoosRageblade','RedBuff'],['KrakensFury','Deathblade'],['LastWhisper','GiantSlayer']],
      [['GargoyleStoneplate','SteadfastHeart'],['WarmogsArmor','Crownguard'],['SpiritVisage','DragonsClaw']]],
    roll:['8레벨 · 보통 4-2','나르로 버티다가 8레벨에서 베인 2성과 앞라인 2성을 찾습니다. 이미 방어력 감소를 챙겼다면 최후의 속삭임 자리에 다른 딜 아이템을 써도 됩니다. 조합이 안정되면 9레벨 파이크를 준비하세요.'],
    note:'나르로 공격속도 아이템을 들고 가다가 베인이 나오면 넘겨주세요.',stages:[
      [4,'나르로 시작','올라프·바루스·카밀로 락을 켜고 나르를 뒤에 둡니다.','Gnar Olaf Varus Camille'],
      [6,'락 전환 준비','스웨인으로 앞라인을 보강하고 사미라로 재주꾼을 연결합니다.','Gnar Olaf Varus Camille Swain Samira'],
      [8,'베인으로 교체','베인에게 나르의 아이템을 옮기고 로크와 갈리오로 전열을 보강합니다.','Vayne Olaf Varus Camille Swain Locke Galio KSante'],
      [9,'파이크 추가','파이크를 찾으면 넣어서 락 7을 엽니다.','Vayne Olaf Varus Camille Swain Locke Galio KSante Pyke']]},
  {id:'graves',name:'비치 팝 그레이브즈',folder:'value',type:'ad',carry:'Graves',starts:['Taric','Zoe','Ashe','Renekton'],
    tank:'Zac',items:[[['Bloodthirster','HandOfJustice'],['InfinityEdge','Deathblade'],['SteraksGage','EdgeOfNight']],
      [['WarmogsArmor','Crownguard'],['GargoyleStoneplate','SteadfastHeart'],['SpiritVisage','DragonsClaw']]],
    roll:['8레벨 · 보통 4-2','8레벨에서 그레이브즈와 자크를 찾고, 둘의 2성을 우선합니다. 체력이 낮으면 9레벨을 강행하기보다 8레벨에서 전열을 먼저 완성하세요.'],
    note:'초반 비치 팝으로 버티다가 그레이브즈와 자크를 찾습니다.',stages:[
      [4,'비치 팝 시작','타릭과 레넥톤을 앞에 두고 악기가 애쉬에 닿도록 배치합니다.','Taric Zoe Ashe Renekton'],
      [6,'무법자 준비','키아나를 넣어 두면 그레이브즈를 찾았을 때 무법자를 바로 켤 수 있습니다.','Taric Ashe Renekton Syndra Qiyana Braum'],
      [8,'그레이브즈·자크 합류','그레이브즈가 악기 효과를 받는 칸을 먼저 잡습니다.','Taric Ashe Renekton Syndra Graves Zac Qiyana Braum'],
      [9,'탈리야로 비치 팝 7','탈리야를 찾으면 비치 팝 7이 열립니다.','Taric Ashe Renekton Syndra Graves Zac Qiyana Braum Taliyah']]},
  {id:'viego',name:'펜타킬 비에고 리롤',folder:'reroll',type:'ad',carry:'Viego',starts:['Viego','Gnar','Olaf'],rerollLevel:7,reroll:['Viego'],
    tank:'Yorick',items:[[['Bloodthirster','HandOfJustice'],['TitansResolve','Quicksilver'],['SteraksGage','EdgeOfNight']],
      [['WarmogsArmor','Crownguard'],['GargoyleStoneplate','SteadfastHeart'],['BrambleVest','DragonsClaw']]],
    roll:['7레벨 · 보통 3-5~4-1','비에고가 여러 장 모였고 경쟁이 적다면, 2성과 전열을 먼저 맞춘 뒤 50골드 이자로 3성을 노립니다. 체력이 위험하면 골드를 더 쓰고, 비에고가 겹치거나 적게 나오면 케일 전환을 고려하세요.'],
    note:'비에고가 잘 모일 때 7레벨에서 3성을 노리는 경로입니다.',stages:[
      [4,'펜타킬 재료 모으기','아직 비에고가 없다면 올라프를 앞에 두고 나르·카서스로 펜타킬을 켭니다.','Gnar Olaf Karthus Camille'],
      [6,'비에고 합류','카밀로 학살자, 룰루로 안무가를 연결합니다.','Gnar Olaf Karthus Viego Camille Lulu'],
      [7,'비에고 3성 노리기','비에고가 충분히 모였다면 7레벨에서 리롤하고 요릭으로 앞라인을 보강합니다.','Gnar Olaf Karthus Viego Camille Lulu Yorick'],
      [8,'케일 추가','비에고를 완성한 뒤 레벨을 올릴 여유가 생기면 케일을 넣습니다.','Gnar Olaf Karthus Viego Camille Lulu Yorick Kayle'],
      [9,'모데카이저 추가','9레벨에 도달하면 모데카이저로 펜타킬 7을 엽니다.','Gnar Olaf Karthus Viego Camille Lulu Yorick Kayle Mordekaiser']]},
  {id:'ashe',name:'비치 팝 애쉬 리롤',folder:'reroll',type:'ad',carry:'Ashe',starts:['Taric','Zoe','Ashe','Renekton'],rerollLevel:6,reroll:['Ashe'],
    tank:'Taric',items:[[['GuinsoosRageblade','RedBuff'],['KrakensFury','Deathblade'],['LastWhisper','GiantSlayer']],
      [['GargoyleStoneplate','SteadfastHeart'],['WarmogsArmor','Crownguard'],['SpiritVisage','DragonsClaw']]],
    roll:['6레벨 · 보통 3-2','애쉬 2성과 앞라인을 먼저 맞춘 뒤 50골드 초과분으로 애쉬 3성을 노립니다. 애쉬가 적게 나오거나 여러 명과 겹치면 8레벨 그레이브즈 전환을 고려하세요.'],
    note:'애쉬가 일찍 여러 장 모였다면 그레이브즈로 갈아타기 전에 애쉬 3성을 노려볼 수 있습니다.',stages:[
      [4,'애쉬에 아이템 장착','타릭과 레넥톤을 앞에 두고 애쉬가 악기 강화를 받게 합니다.','Taric Zoe Ashe Renekton'],
      [6,'애쉬 3성 노리기','잭스로 신속타격대를, 애니로 전쟁기계와 비전 마법사를 연결합니다.','Taric Zoe Ashe Renekton Jax Annie'],
      [8,'자크·그레이브즈 추가','애쉬를 완성한 뒤 자크로 전열을 보강하고 그레이브즈를 추가합니다.','Taric Zoe Ashe Renekton Jax Annie Zac Graves'],
      [9,'탈리야로 비치 팝 7','탈리야를 찾으면 비치 팝 7까지 열립니다.','Taric Zoe Ashe Renekton Jax Annie Zac Graves Taliyah']]},
  {id:'kayle',name:'펜타킬 케일',folder:'value',type:'mixed',carry:'Kayle',starts:['Gnar','Olaf','Viego'],
    tank:'Yorick',items:[[['GuinsoosRageblade','NashorsTooth'],['RabadonsDeathcap','ArchangelsStaff'],['JeweledGauntlet','GiantSlayer']],
      [['GargoyleStoneplate','SteadfastHeart'],['WarmogsArmor','Crownguard'],['IonicSpark','SpiritVisage']]],
    roll:['8레벨 · 보통 4-2','8레벨에서 케일 2성과 요릭으로 전열을 갖춥니다. 안정되면 9레벨에서 모데카이저를 찾아 펜타킬 7을 여세요.'],
    note:'비에고 3성에 골드를 쓰기 어려울 때 케일과 고코스트 기물을 찾는 경로입니다.',stages:[
      [4,'펜타킬 시작','올라프·나르·카서스로 펜타킬을 켜고 타릭으로 전열을 보강합니다.','Gnar Olaf Karthus Taric'],
      [6,'중간 전열 보강','비에고가 나오면 배치하고 잭스를 넣어 다음 전환을 준비합니다.','Gnar Olaf Karthus Taric Viego Jax'],
      [8,'케일·요릭 합류','케일을 뒤에 두고 잭스로 신속타격대를 연결합니다.','Gnar Olaf Karthus Taric Viego Jax Kayle Yorick'],
      [9,'모데카이저로 펜타킬 7','모데카이저를 추가하면 펜타킬 7이 열립니다.','Gnar Olaf Karthus Taric Viego Jax Kayle Yorick Mordekaiser']]},
];
let boardScrollBeforeNotes = 0;
const patchRefreshMs = 5 * 60 * 1000;
let patchTimer, patchRequest, lastPatchCheck = 0, officialPatch;
let focusedTrait = null, plans = [], activePlanId;
const folderOpen = new Set(Object.keys(folders));
const histories = new Map();
let filter = {champions:'all',items:'core',augments:'all'};
let searches = {champions:'',items:'',augments:''};
let undo = [], redo = [], toastTimer;
let cloudAccount = null;
let googleScript, googleRefreshAt = 0, googleInitializing = false;

const image = (url, alt = '', lazy = false) => url ? `<img src="${escape(url)}" alt="${escape(alt)}" draggable="false" ${lazy ? 'loading="lazy"' : ''} decoding="async">` : '';
const attr = (type, id, count = '') => `data-detail="${type}" data-key="${escape(id)}" data-count="${count}"`;
const coach = unit => (data.champions[unit.id].stats?.range || 1) >= 3 ? 3 : 0;
const isUnit = index => Number.isInteger(index) && index >= 0 && index < 28 && state.board[index];

function sameChampion(id) {
  if (id === 'DA_AkaliKDA19' || id === 'DA_Akali_TrueDamage19') return '아칼리';
  return data.champions[id].name;
}

function sanitize(candidate) {
  if (!candidate || !Array.isArray(candidate.board) || candidate.board.length !== 28 || !Array.isArray(candidate.augments)) throw Error('유효한 조합이 아닙니다.');
  return {
    board:candidate.board.map(cell => {
      if (cell === null) return null;
      if (!cell || !Object.hasOwn(data.champions,cell.id)) throw Error('세트 19에 없는 챔피언이 조합에 들어 있습니다.');
      return {id:cell.id, stars:[1,2,3,4].includes(cell.stars) ? cell.stars : 2,
        items:Array.isArray(cell.items) ? cell.items.filter(id => Object.hasOwn(data.items,id)).slice(0,3) : [],
        core:cell.core === true};
    }),
    augments:[...new Set(candidate.augments.filter(id => Object.hasOwn(data.augments,id)))],
    level:Number.isInteger(candidate.level) && candidate.level >= 1 && candidate.level <= 11 ? candidate.level : 8,
    extras:Object.fromEntries(Object.entries(candidate.extras || {}).filter(([key,slot]) => /^(idol-1|instrument-[12]|spotlight-1|clone-[1-9])$/.test(key) && Number.isInteger(slot) && slot >= 0 && slot < 28)),
    instruments:defaultInstruments.map((fallback,index) => Object.hasOwn(instruments[index], candidate.instruments?.[index]) ? candidate.instruments[index] : fallback),
  };
}

const boardJSON = value => JSON.stringify(value,(key,entry) => key === 'craftedSlots' ? undefined : entry);

function encode(comp) {
  const bytes = new TextEncoder().encode(boardJSON(comp));
  return 'BB19.' + btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}

function shareLink() {
  const url = new URL(location.href);
  url.search = '';
  url.hash = encode(state);
  return url.href;
}

function decode(input) {
  let code = input.trim();
  try { code = new URL(code).hash.slice(1); } catch { code = code.replace(/^#/,''); }
  if (!/^BB19\.[\w-]{1,16000}$/.test(code)) throw Error('tft-teambilder 공유 링크 또는 BB19 조합 코드를 입력하세요.');
  const binary = atob(code.slice(5).replace(/-/g,'+').replace(/_/g,'/'));
  return sanitize(JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, character => character.charCodeAt(0)))));
}

function persist() {
  currentPlan().board = state;
  if (cloudAccount) {
    refreshAccountButton();
    persistCraftState();
    return;
  }
  try {
    localStorage.setItem(plansStorageKey, serializeBuilds());
  } catch {
    toast('브라우저 저장 공간을 사용할 수 없어 전장을 기기에 저장하지 못했습니다.');
  }
  persistCraftState();
}

function currentPlan() {
  return plans.find(plan => plan.id === activePlanId);
}

function normalizePlans(saved) {
  const ids = new Set();
  return (Array.isArray(saved?.plans) ? saved.plans : []).flatMap(plan => {
    if (!plan || typeof plan.id !== 'string' || !/^[\w-]{1,80}$/.test(plan.id) || ids.has(plan.id)) return [];
    try {
      const board = sanitize(plan.board);
      ids.add(plan.id);
      return [{id:plan.id,name:String(plan.name || '전장').trim().slice(0,35) || '전장',
        folder:Object.hasOwn(folders,plan.folder) ? plan.folder : 'reroll',
        type:Object.hasOwn(deckTypes,plan.type) ? plan.type : '',board}];
    } catch { return []; }
  });
}

function deviceBuilds() {
  try {
    const saved = JSON.parse(localStorage.getItem(plansStorageKey) || 'null');
    const available = normalizePlans(saved);
    if (available.length) return {activePlanId:saved.activePlanId,plans:available};
  } catch { /* Fall back to the previous saved board. */ }
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) return {plans:[{id:crypto.randomUUID(),name:'전장 1',folder:'reroll',type:'',board:sanitize(JSON.parse(saved))}]};
  } catch { toast('저장된 조합을 불러오지 못했습니다.'); }
  return null;
}

function loadPlans(saved) {
  plans = normalizePlans(saved);
  if (!plans.length) plans = [{id:crypto.randomUUID(),name:'전장 1',folder:'reroll',type:'',board:emptyState()}];
  activePlanId = plans.find(plan => plan.id === saved?.activePlanId)?.id || plans[0].id;
  state = currentPlan().board;
}

const serializeBuilds = () => boardJSON({activePlanId,plans});
const unsavedAccountBuilds = () => cloudAccount && serializeBuilds() !== cloudAccount.saved;
const craftStorageKey = () => 'tft-craft-state-set19-v1:' + (cloudAccount?.scope || 'guest');

function craftRecords() {
  return plans.flatMap(plan => {
    const marks = plan.board.board.flatMap((unit,index) => unit?.craftedSlots?.some(Boolean) ? [[index,unit.craftedSlots]] : []);
    return marks.length ? [{id:plan.id,board:boardJSON(plan.board),marks}] : [];
  });
}

function restoreCraftRecords(records) {
  const byPlan = new Map((Array.isArray(records) ? records : []).filter(record => record && typeof record.id === 'string').map(record => [record.id,record]));
  for (const plan of plans) {
    const record = byPlan.get(plan.id);
    if (!record || record.board !== boardJSON(plan.board) || !Array.isArray(record.marks)) continue;
    for (const mark of record.marks) {
      if (!Array.isArray(mark)) continue;
      const [index,slots] = mark;
      const unit = Number.isInteger(index) && plan.board.board[index];
      if (unit && Array.isArray(slots)) unit.craftedSlots = unit.items.map((_,slot) => slots[slot] === true);
    }
  }
}

function persistCraftState() {
  try {
    const draft = unsavedAccountBuilds() ? serializeBuilds() : null;
    const saved = {materials:[...ownedMaterials],records:craftRecords(),revision:cloudAccount?.revision ?? null,draft};
    if (draft || saved.materials.length || saved.records.length) localStorage.setItem(craftStorageKey(),JSON.stringify(saved));
    else localStorage.removeItem(craftStorageKey());
  } catch { toast('브라우저 저장 공간에 재료와 제작 기록을 저장하지 못했습니다.'); }
}

function restoreCraftState() {
  try {
    const saved = JSON.parse(localStorage.getItem(craftStorageKey()) || 'null');
    if (!saved) return;
    if (Array.isArray(saved.materials)) ownedMaterials = new Map(saved.materials.filter(entry => Array.isArray(entry) &&
      data.items[entry[0]]?.category === 'component' && Number.isSafeInteger(entry[1]) && entry[1] > 0));
    if (cloudAccount && saved.draft && saved.revision === cloudAccount.revision) loadPlans(JSON.parse(saved.draft));
    restoreCraftRecords(saved.records);
  } catch { /* The saved account or device decks remain usable. */ }
}

function warnUnsavedAccountBuilds(event) {
  event.preventDefault();
  event.returnValue = '';
}

function refreshAccountButton() {
  if (!cloudAccount) return;
  const button = $('#account-save');
  const dirty = unsavedAccountBuilds();
  button.hidden = false;
  button.disabled = cloudAccount.saving || cloudAccount.loading || !dirty;
  button.textContent = cloudAccount.saving ? '저장 중…' : !dirty && cloudAccount.revision > 0 ? '계정 저장됨' : '계정에 저장';
  if (dirty) window.addEventListener('beforeunload',warnUnsavedAccountBuilds);
  else window.removeEventListener('beforeunload',warnUnsavedAccountBuilds);
}

async function accountRequest(path,options = {}) {
  return fetch(path,{cache:'no-store',signal:AbortSignal.timeout(8000),...options});
}

async function prepareGoogleSignIn() {
  if (cloudAccount?.provider === 'google' || googleInitializing || Date.now() < googleRefreshAt) return;
  googleInitializing = true;
  const container = $('#google-sign-in');
  try {
    googleScript ||= new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    await googleScript;
    const response = await accountRequest('./api/google/challenge',{method:'POST'});
    if (!response.ok) return;
    const {clientId,nonce} = await response.json();
    window.google.accounts.id.initialize({client_id:clientId,nonce,callback:finishGoogleSignIn,ux_mode:'popup',locale:'ko'});
    container.hidden = false;
    container.replaceChildren();
    window.google.accounts.id.renderButton(container,{type:'icon',shape:'pill',size:'large',theme:'outline',locale:'ko'});
    googleRefreshAt = Date.now()+240000;
    setTimeout(() => { if (!document.hidden) prepareGoogleSignIn(); },241000);
  } catch { container.hidden = true; }
  finally { googleInitializing = false; }
}

async function finishGoogleSignIn({credential}) {
  if (unsavedAccountBuilds() && !window.confirm('현재 덱에 저장하지 않은 변경이 있습니다. Google 계정으로 전환할까요?')) return;
  try {
    const response = await accountRequest('./api/google/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential})});
    if (!response.ok) throw Error('Google sign-in failed');
    window.removeEventListener('beforeunload',warnUnsavedAccountBuilds);
    location.reload();
  } catch { toast('Google 로그인에 실패했습니다. 새로고침한 뒤 다시 시도해 주세요.'); }
}

async function signOutGoogle() {
  try {
    const response = await accountRequest('./api/google/logout',{method:'POST'});
    if (!response.ok) throw Error('Google sign-out failed');
    window.removeEventListener('beforeunload',warnUnsavedAccountBuilds);
    location.reload();
  } catch { toast('로그아웃에 실패했습니다. 다시 시도해 주세요.'); }
}

async function readAccountBuilds() {
  const response = await accountRequest('./api/my-builds');
  if (!response.ok) throw Error('account unavailable');
  const result = await response.json();
  if (!Number.isSafeInteger(result.revision) || result.revision < 0) throw Error('invalid revision');
  return result;
}

async function loadAccount() {
  try {
    const response = await accountRequest('./api/account');
    if (!response.ok) return false;
    const identity = await response.json();
    if (!identity.signedIn) return false;
    const {builds,revision,scope} = await readAccountBuilds();
    loadPlans(builds);
    cloudAccount = {revision,scope,provider:identity.provider,saved:serializeBuilds(),saving:false,loading:false};
    $('#account-sign-in').hidden = true;
    $('#account-menu').hidden = false;
    refreshAccountButton();
    return true;
  } catch {
    toast('계정 저장에 연결하지 못했습니다. 이 기기의 덱으로 작업할 수 있습니다.');
    return false;
  }
}

async function saveAccountBuilds() {
  if (!unsavedAccountBuilds() || cloudAccount.saving || cloudAccount.loading) return;
  if (plans.length > 200) return toast('계정에는 전장을 최대 200개 저장할 수 있습니다.');
  const snapshot = serializeBuilds();
  cloudAccount.saving = true;
  refreshAccountButton();
  try {
    const response = await accountRequest('./api/my-builds',{
      method:'PUT',headers:{'content-type':'application/json'},
      body:JSON.stringify({revision:cloudAccount.revision,scope:cloudAccount.scope,builds:JSON.parse(snapshot)}),
    });
    if (response.status === 409) {
      if ((await response.json()).error === 'account_changed') return toast('로그인 계정이 바뀌었습니다. 기존 계정으로 다시 로그인해 주세요.');
      showDialog('다른 기기에서 덱을 저장했습니다.',`<p>현재 작업은 이 탭에 남아 있습니다. 계정에 저장된 최신 덱으로 바꾸려면 다시 불러오세요.</p><div class="dialog-actions"><button data-action="close">계속 보기</button><button class="primary" data-action="reload-account">계정 덱 다시 불러오기</button></div>`);
      return;
    }
    if (response.status === 401) return toast('로그인이 만료됐습니다. 이 탭을 열어 두고 다른 탭에서 다시 로그인해 주세요.');
    if (response.status === 413) return toast('덱 저장 용량을 초과했습니다. 일부 전장을 정리한 뒤 다시 저장해 주세요.');
    if (!response.ok) throw Error('save failed');
    const result = await response.json();
    cloudAccount.revision = result.revision;
    cloudAccount.saved = snapshot;
    persistCraftState();
    toast('계정에 덱을 저장했습니다.');
  } catch { toast('계정에 저장하지 못했습니다. 다시 시도해 주세요.'); }
  finally {
    cloudAccount.saving = false;
    refreshAccountButton();
  }
}

async function reloadAccountBuilds() {
  if (!cloudAccount || cloudAccount.saving || cloudAccount.loading) return;
  if (unsavedAccountBuilds() && !window.confirm('저장하지 않은 변경을 지우고 계정에 저장된 덱을 불러올까요?')) return;
  cloudAccount.loading = true;
  refreshAccountButton();
  const started = serializeBuilds();
  try {
    const {builds,revision,scope} = await readAccountBuilds();
    if (scope !== cloudAccount.scope) return toast('로그인 계정이 바뀌었습니다. 새로고침해 주세요.');
    if (started !== serializeBuilds()) return toast('작업 중인 변경이 있습니다. 다시 불러오려면 한 번 더 눌러 주세요.');
    const records = craftRecords();
    loadPlans(builds);
    restoreCraftRecords(records);
    cloudAccount.revision = revision;
    cloudAccount.saved = serializeBuilds();
    persistCraftState();
    histories.clear();
    undo = [];
    redo = [];
    selected = pendingItem = selectedSummon = focusedTrait = null;
    dialog.close();
    render();
    toast('계정에 저장된 덱을 불러왔습니다.');
  } catch { toast('계정에 저장된 덱을 불러오지 못했습니다.'); }
  finally {
    cloudAccount.loading = false;
    refreshAccountButton();
  }
}

function importDeviceBuilds() {
  if (!cloudAccount) return;
  const incoming = deviceBuilds()?.plans || [];
  const existing = new Set(plans.map(({name,folder,type,board}) => boardJSON([name,folder,type || '',board])));
  const additions = incoming.filter(({name,folder,type,board}) => {
    const key = JSON.stringify([name,folder,type || '',board]);
    if (existing.has(key)) return false;
    existing.add(key);
    return true;
  });
  if (!additions.length) return toast('가져올 새 덱이 없습니다.');
  const emptyAccount = cloudAccount.revision === 0 && !unsavedAccountBuilds();
  if ((emptyAccount ? 0 : plans.length) + additions.length > 200) return toast('계정에는 전장을 최대 200개 저장할 수 있습니다.');
  if (emptyAccount) plans = [];
  const ids = new Set(plans.map(plan => plan.id));
  for (const plan of additions) {
    const id = ids.has(plan.id) ? crypto.randomUUID() : plan.id;
    plans.push({...plan,id});
    ids.add(id);
  }
  dialog.close();
  if (emptyAccount) {
    activePlanId = plans[0].id;
    state = plans[0].board;
  }
  persist();
  render();
  toast(`${additions.length}개 덱을 가져왔습니다. 계정에 저장을 눌러 완료하세요.`);
}

function activatePlan(plan, refresh = true) {
  if (activePlanId && state) histories.set(activePlanId,{undo,redo});
  activePlanId = plan.id;
  state = plan.board;
  ({undo,redo} = histories.get(plan.id) || {undo:[],redo:[]});
  folderOpen.add(plan.folder);
  selected = pendingItem = selectedSummon = focusedTrait = null;
  persist();
  if (refresh) {
    setView('board');
    render();
    $('#plans [aria-current="true"]')?.focus({preventScroll:true});
  }
}

function openSharedPlan(refresh = true) {
  const board = decode(location.hash);
  const match = plans.find(plan => boardJSON(plan.board) === boardJSON(board));
  const plan = match || {id:crypto.randomUUID(),name:'공유 조합',folder:currentPlan().folder,board};
  if (!match) plans.push(plan);
  history.replaceState(null,'',location.pathname + location.search);
  activatePlan(plan,refresh);
}

function reconcileCraftMaterials(before,after) {
  const changes = new Map();
  for (const [comp,sign] of [[before,1],[after,-1]]) {
    for (const unit of comp?.board || []) {
      unit?.craftedSlots?.forEach((crafted,slot) => {
        if (!crafted) return;
        for (const id of data.items[unit.items[slot]].recipe) changes.set(id,(changes.get(id) || 0)+sign);
      });
    }
  }
  const counts = [...changes].map(([id,delta]) => [id,(ownedMaterials.get(id) || 0)+delta]);
  if (counts.some(([,count]) => count < 0)) {
    toast('돌려받은 재료가 부족해 제작 아이템을 복구할 수 없습니다.');
    return false;
  }
  for (const [id,count] of counts) {
    if (count) ownedMaterials.set(id,count);
    else ownedMaterials.delete(id);
  }
  if ([...changes.values()].some(delta => delta > 0)) toast('사용했던 재료를 돌려받았습니다.');
  return true;
}

function apply(next) {
  if (JSON.stringify(state) === JSON.stringify(next) || !reconcileCraftMaterials(state,next)) return;
  undo.push(state);
  if (undo.length > 60) undo.shift();
  redo = [];
  state = next;
  persist();
  render();
}

function edit(update) {
  const next = structuredClone(state);
  update(next);
  apply(next);
}

function changeHistory(source, destination) {
  if (!source.length) return;
  if (!reconcileCraftMaterials(state,source.at(-1))) return;
  destination.push(state);
  state = source.pop();
  selected = null;
  pendingItem = null;
  selectedSummon = null;
  persist();
  render();
}

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { element.hidden = true; }, 2600);
}

function unitTraits(cell) {
  const counts = {...data.champions[cell.id].traits};
  for (const id of cell.items) {
    const trait = data.items[id].trait;
    if (trait && data.traits[trait]) counts[trait] = Math.max(counts[trait] || 0, 1);
  }
  return counts;
}

function traitSummary(comp = state) {
  const groups = new Map();
  for (const cell of comp.board.filter(Boolean)) {
    const counts = unitTraits(cell);
    const key = sameChampion(cell.id);
    const combined = groups.get(key) || {};
    for (const [id,count] of Object.entries(counts)) combined[id] = Math.max(combined[id] || 0, count);
    groups.set(key,combined);
  }
  const counts = {};
  for (const group of groups.values()) for (const [id,count] of Object.entries(group)) counts[id] = (counts[id] || 0) + count;
  return Object.entries(counts).filter(([id]) => data.traits[id]).map(([id,count]) => {
    const trait = data.traits[id];
    const tier = trait.breakpoints.filter(stage => count >= stage.min).at(-1);
    return {id, count, trait, tier};
  }).sort((a,b) => Number(Boolean(b.tier)) - Number(Boolean(a.tier)) || b.count - a.count || a.trait.name.localeCompare(b.trait.name,'ko'));
}

function summonLayout(comp, traits = traitSummary(comp)) {
  const active = Object.fromEntries(traits.filter(({tier}) => tier).map(({id,count}) => [id,count]));
  const rakan = comp.board.filter(unit => unit?.id === 'DA_Rakan19').sort((a,b) => b.stars - a.stars || b.items.length - a.items.length)[0];
  const sizes = {idol:Number(Boolean(active.DA_DemonVision19)),instrument:active.DA_OceanSong19 >= 5 ? 2 : Number(Boolean(active.DA_OceanSong19)),
    spotlight:Number(Boolean(active.DA_Manager19)),clone:rakan ? (rakan.stars >= 3 ? 9 : 2) : 0};
  const pieces = Object.entries(sizes).flatMap(([type,size]) => Array.from({length:size}, (_,index) => {
    const template = summonTypes[type];
    const instrument = type === 'instrument' ? comp.instruments[index] : null;
    const portrait = {idol:summonArt('infernal-idol'),clone:data.champions.DA_Rakan19.icon}[type];
    return {...template,type,id:`${type}-${index+1}`,name:instrument ? instruments[index][instrument] : template.name,
      icon:instrument ? summonArt(instrument) : portrait || data.traits[template.trait].icon,
      items:type === 'clone' ? rakan.items.filter(id => ['core','radiant','emblem'].includes(data.items[id].category)) : []};
  }));
  const occupied = new Set(comp.board.flatMap((unit,index) => unit ? [index] : []));
  for (const piece of pieces) {
    const preferred = comp.extras[piece.id];
    if (preferred !== undefined && (piece.overlay || !occupied.has(preferred))) {
      piece.slot = preferred;
      if (!piece.overlay) occupied.add(preferred);
    }
  }
  for (const piece of pieces) {
    if (piece.slot !== undefined) continue;
    const columns = [3,2,4,1,5,0,6];
    const rows = [0,1,2,3].sort((a,b) => Math.abs(piece.row-a) - Math.abs(piece.row-b));
    const fallback = rows.flatMap(row => columns.map(column => row*7+column));
    piece.slot = fallback.find(slot => piece.overlay || !occupied.has(slot)) ?? null;
    if (!piece.overlay && piece.slot !== null) occupied.add(piece.slot);
  }
  return pieces;
}

function beachCoverage(pieces) {
  const covered = new Set();
  for (const piece of pieces) {
    if (piece.type !== 'instrument' || piece.slot === null) continue;
    const row = Math.floor(piece.slot / 7), col = piece.slot % 7;
    const offset = row % 2;
    const neighbors = [[row,col-1],[row,col+1],[row-1,col+offset-1],[row-1,col+offset],[row+1,col+offset-1],[row+1,col+offset]];
    for (const [r,c] of neighbors) {
      if (r >= 0 && r < 4 && c >= 0 && c < 7) covered.add(r*7+c);
    }
  }
  return covered;
}

function moveSummon(id, slot) {
  const pieces = summonLayout(state);
  const piece = pieces.find(entry => entry.id === id);
  if (!piece || (!piece.overlay && state.board[slot])) return toast('추가 기물을 놓을 빈 칸을 선택하세요.');
  const other = pieces.find(entry => entry.slot === slot && entry.id !== id && !entry.overlay);
  selectedSummon = null;
  const positions = Object.fromEntries(pieces.filter(entry => entry.slot !== null).map(entry => [entry.id,entry.slot]));
  if (other && !piece.overlay) {
    if (piece.slot === null) delete positions[other.id];
    else positions[other.id] = piece.slot;
  }
  positions[id] = slot;
  edit(next => { next.extras = positions; });
}

function unlockTraits(comp = state) {
  return traitSummary({...comp,board:comp.board.map(unit => unit?.id === smeechId ? null : unit)})
    .filter(({trait}) => trait.category !== 'unique' && trait.breakpoints.some(level => level.min > 0));
}

function levelOptions() {
  return Array.from({length:11},(_,i) => `<option value="${i+1}" ${state.level === i+1 ? 'selected' : ''}>${i+1}</option>`).join('');
}

function renderUnlock() {
  const valid = unlockTraits();
  const active = valid.filter(entry => entry.tier);
  const ready = state.level >= 9 && active.length >= 9;
  $('#unlock-shortcut').innerHTML = `<span class="shortcut-icon">◇</span><strong>스미치 해금</strong><span>레벨 ${state.level}/9 · 활성 특성 ${active.length}/9</span><b>${ready ? '조건 충족' : '진행도 보기'}</b>`;
  if (activeView !== 'unlocks') return;
  const unit = data.champions[smeechId];
  const activeIds = new Set(active.map(entry => entry.id));
  const starters = new Set(state.board.filter(Boolean).map(unit => sameChampion(unit.id)));
  const suggestions = Object.entries(data.champions).flatMap(([id,champ]) => {
    if (id === smeechId || champ.unlock.length || champ.cost < 1 || champ.cost > 5 || starters.has(sameChampion(id))) return [];
    const gains = Object.entries(champ.traits).filter(([traitId, amount]) => {
      const trait = data.traits[traitId];
      const progress = valid.find(entry => entry.id === traitId)?.count || 0;
      const threshold = trait?.breakpoints.find(level => level.min > 0)?.min;
      return trait?.category !== 'unique' && !activeIds.has(traitId) && threshold && progress + amount >= threshold;
    }).map(([traitId]) => data.traits[traitId].name);
    return gains.length ? [{id,champ,gains}] : [];
  }).sort((a,b) => b.gains.length-a.gains.length || a.champ.cost-b.champ.cost).slice(0,8);
  $('#unlock-view').innerHTML = `
    <div class="unlock-hero"><div><span class="eyebrow">세트 19 · 7코스트</span><h2>스미치 해금</h2><p>9레벨에 도달하고 고유 특성을 제외한 특성 9개를 동시에 활성화하세요.</p></div>${image(unit.splash)}</div>
    <div class="unlock-checks">
      <div class="unlock-check"><span>플레이어 레벨</span><strong>${state.level}<small> / 9</small></strong><label>현재 레벨 <select data-level aria-label="플레이어 레벨">${levelOptions()}</select></label></div>
      <div class="unlock-check"><span>활성 특성</span><strong>${active.length}<small> / 9</small></strong><progress max="9" value="${Math.min(active.length,9)}" aria-label="활성 특성 진행도"></progress></div>
      <div class="unlock-check"><span>현재 전장</span><strong class="${ready ? 'ready' : ''}">${ready ? '조건 충족' : '해금 준비 중'}</strong><small>스미치 자신의 특성과 고유 특성은 계산에서 제외합니다.</small></div>
    </div>
    <div class="unlock-sections">
      <section><h3>현재 활성 특성</h3><div class="unlock-traits">${active.map(({trait,count}) => `<span>${image(trait.icon)}${escape(trait.name)} <b>${count}</b></span>`).join('') || '<p>전장에 챔피언을 추가하면 활성 특성이 표시됩니다.</p>'}</div></section>
      <section><h3>한 명을 추가해 켤 수 있는 특성</h3><div class="suggestions">${suggestions.map(({id,champ,gains}) => `<button data-suggest="${id}">${image(champ.icon)}<span><strong>${escape(champ.name)}</strong><small>${escape(gains.join(' · '))}</small></span><b>+${gains.length}</b></button>`).join('') || '<p>현재 전장에서 한 명을 추가해 즉시 활성화할 후보가 없습니다.</p>'}</div></section>
      <section class="unlock-example"><div><h3>9레벨 예시 조합</h3><div class="example-units">${unlockExample.map(id => image(data.champions[id].icon,data.champions[id].name)).join('')}</div></div><button data-action="smeech-example" class="primary">전장에 불러오기</button></section>
    </div>`;
}

function miniItem(id, markup = '') {
  const item = data.items[id];
  return `<button class="mini-item" type="button" aria-label="${escape(item.name)}" ${attr('items',id)} ${markup}>${image(item.icon)}</button>`;
}

function deckTypeBadge(type) {
  const label = deckTypes[type];
  if (!label) return '';
  const axe = '<svg data-deck-icon="ad" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 16.5 14.4 3.1a1.55 1.55 0 0 1 2.3 2.1L2 21zm5 4.7c2.5-1.7 3.3-4.2 2.4-6.7l5.7-6.2c2.8 1.6 5.5.6 6.8-2.5.5 6.2-1.6 11-5.8 13.8A12.5 12.5 0 0 1 7 21.2z"/></svg>';
  const comet = '<svg data-deck-icon="ap" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.7 4.7a6.2 6.2 0 0 1 8.8 8.7l-8.3 8.1-.4-3.7L2 23l5.7-11.1-4-.1z"/></svg>';
  const icons = type === 'mixed' ? axe + comet : type === 'ad' ? axe : comet;
  return `<span class="deck-type" role="img" aria-label="${label}" title="${label}">${icons}</span>`;
}

function renderPlans() {
  const plan = currentPlan();
  $('#board-heading').textContent = plan.name;
  $('#board-heading').title = plan.name;
  const badge = $('#board-deck-type');
  badge.innerHTML = deckTypeBadge(plan.type);
  badge.hidden = !badge.firstElementChild;
  const scroll = new Map([...document.querySelectorAll('.plan-tabs')].map(list => [list.closest('[data-folder]').dataset.folder,list.scrollTop]));
  $('#plans').innerHTML = Object.entries(folders).map(([id,name]) => {
    const entries = plans.filter(entry => entry.folder === id);
    const tabs = entries.map(entry => {
      const id = escape(entry.id);
      const name = escape(entry.name);
      return `<div class="plan-row" data-plan-row="${id}" draggable="true">
        <button class="plan-tab" data-plan-id="${id}" ${entry.id === activePlanId ? 'aria-current="true"' : ''} title="${name}"><span class="plan-name">${name}</span>${deckTypeBadge(entry.type)}</button>
        <button class="plan-more" type="button" data-action="plan-menu" data-target-plan="${id}" aria-label="${name} 탭 관리" title="탭 관리">⋯</button>
      </div>`;
    }).join('');
    return `<details class="plan-folder" data-folder="${id}" ${folderOpen.has(id) ? 'open' : ''}>
      <summary><span>${name}</span><span class="folder-count">${entries.length}</span></summary>
      <div class="plan-tabs" role="group" aria-label="${name} 전장 탭">${tabs || '<span class="empty-folder">저장된 전장 없음</span>'}</div>
    </details>`;
  }).join('');
  for (const list of document.querySelectorAll('.plan-tabs')) list.scrollTop = scroll.get(list.closest('[data-folder]').dataset.folder) || 0;
}

function planDialog(plan) {
  let number = plans.length + 1;
  while (plans.some(entry => entry.name === `전장 ${number}`)) number++;
  const name = plan?.name || `전장 ${number}`;
  const folder = plan?.folder || currentPlan().folder;
  const options = Object.entries(folders).map(([id,label]) => `<option value="${id}" ${id === folder ? 'selected' : ''}>${label}</option>`).join('');
  const types = Object.entries(deckTypes).map(([id,label]) => `<option value="${id}" ${id === plan?.type ? 'selected' : ''}>${label}</option>`).join('');
  showDialog(plan ? '전장 정보 변경' : '새 전장 만들기',`<form data-plan-form data-target-plan="${escape(plan?.id || '')}">
    <label>전장 이름<input name="name" value="${escape(name)}" maxlength="35" required></label>
    <label>폴더 <select name="folder">${options}</select></label>
    <label>덱 유형 <select name="type"><option value="">미지정</option>${types}</select></label>
    <div class="dialog-actions"><button type="button" data-action="close">취소</button><button class="primary" type="submit">${plan ? '저장' : '만들기'}</button></div>
  </form>`);
}

function savePlan(form) {
  const fields = new FormData(form);
  const name = String(fields.get('name') || '').trim();
  const folder = fields.get('folder');
  const type = Object.hasOwn(deckTypes,fields.get('type')) ? fields.get('type') : '';
  if (!name || !Object.hasOwn(folders,folder)) return toast('전장 이름과 폴더를 선택하세요.');
  dialog.close();
  if (form.dataset.targetPlan) {
    const plan = plans.find(entry => entry.id === form.dataset.targetPlan);
    if (!plan) return;
    Object.assign(plan,{name,folder,type});
    folderOpen.add(folder);
    persist();
    return renderPlans();
  }
  const plan = {id:crypto.randomUUID(),name,folder,type,board:emptyState()};
  plans.push(plan);
  activatePlan(plan);
}

function planMenu(plan) {
  const target = `data-target-plan="${escape(plan.id)}"`;
  const entries = plans.filter(entry => entry.folder === plan.folder);
  const index = entries.indexOf(plan);
  showDialog(plan.name,`<div class="plan-menu">
    <button data-action="edit-plan" ${target}>이름 · 폴더 · 덱 유형 변경</button>
    <button data-action="duplicate-plan" ${target}>전장 복제</button>
    <button data-action="plan-up" ${target} ${index === 0 ? 'disabled' : ''}>위로 이동</button>
    <button data-action="plan-down" ${target} ${index === entries.length-1 ? 'disabled' : ''}>아래로 이동</button>
    <button class="danger" data-action="delete-plan" ${target}>전장 삭제</button>
  </div>`);
}

function duplicatePlan(plan) {
  let number = 1;
  let name;
  do {
    const suffix = number === 1 ? ' 복제본' : ` 복제본 ${number}`;
    name = plan.name.slice(0,35-suffix.length) + suffix;
    number++;
  } while (plans.some(entry => entry.name === name && entry.folder === plan.folder));
  const duplicate = {...plan,id:crypto.randomUUID(),name,board:sanitize(plan.board)};
  plans.splice(plans.indexOf(plan)+1,0,duplicate);
  activatePlan(duplicate);
  toast('전장을 복제했습니다.');
}

function deletePlan(plan) {
  reconcileCraftMaterials(plan.board,null);
  const folder = plans.filter(entry => entry.folder === plan.folder);
  const index = folder.indexOf(plan);
  plans.splice(plans.indexOf(plan),1);
  histories.delete(plan.id);
  if (plan.id !== activePlanId) {
    persist();
    renderPlans();
  } else {
    const next = folder[index+1] || folder[index-1] || plans[0] ||
      {id:crypto.randomUUID(),name:'전장 1',folder:plan.folder,type:'',board:emptyState()};
    if (!plans.length) plans.push(next);
    activePlanId = null;
    activatePlan(next);
  }
  toast('전장을 삭제했습니다.');
}

function reorderPlan(source, target, after) {
  if (!source || !target || source === target || source.folder !== target.folder) return;
  plans.splice(plans.indexOf(source),1);
  plans.splice(plans.indexOf(target)+Number(after),0,source);
  persist();
  renderPlans();
  for (const button of document.querySelectorAll('[data-plan-id]')) {
    if (button.dataset.planId === source.id) {
      button.focus({preventScroll:true});
      button.scrollIntoView({block:'nearest'});
      break;
    }
  }
}

function movePlanWithinFolder(plan, offset) {
  const entries = plans.filter(entry => entry.folder === plan.folder);
  const target = entries[entries.indexOf(plan)+offset];
  if (target) reorderPlan(plan,target,offset > 0);
}

function planDropTarget(event) {
  const row = event.target.closest('[data-plan-row]');
  if (!row || row.dataset.planRow === dragging.id || row.closest('[data-folder]').dataset.folder !== dragging.folder) return null;
  const bounds = row.getBoundingClientRect();
  return {row,after:event.clientY > bounds.top + bounds.height / 2};
}

function clearPlanDrop() {
  for (const row of document.querySelectorAll('.plan-drop-before,.plan-drop-after')) {
    row.classList.remove('plan-drop-before','plan-drop-after');
  }
}

function renderBoard() {
  const focusedHex = document.activeElement?.matches('.hex-hit') ? document.activeElement.closest('[data-hex]').dataset.hex : null;
  const chosen = isUnit(selected) ? state.board[selected] : null;
  const rowHint = guide && chosen ? coach(chosen) : null;
  const traits = traitSummary();
  if (focusedTrait && !traits.some(trait => trait.id === focusedTrait)) focusedTrait = null;
  const pieces = summonLayout(state, traits);
  const beach = beachCoverage(pieces);
  const inSlot = new Map(pieces.filter(piece => !piece.overlay && piece.slot !== null).map(piece => [piece.slot,piece]));
  const spotlight = pieces.find(piece => piece.overlay);
  const tray = $('#summon-tray');
  const combatSummons = traits.find(({id,tier}) => id === 'DA_Pentakill19' && tier);
  tray.hidden = !pieces.length && !combatSummons;
  tray.innerHTML = `<strong>추가 기물 <small>${pieces.length}</small></strong><div>${pieces.map(piece => `<span class="summon-entry"><button data-summon="${piece.id}" draggable="true" aria-pressed="${selectedSummon === piece.id}">${image(piece.icon)}${piece.name}${piece.slot === null ? ' · 배치 대기' : ''}</button>${piece.type === 'instrument' ? instrumentPicker(piece) : ''}</span>`).join('')}</div>${pieces.some(piece => piece.type === 'instrument') ? '<small class="range-key">비치 팝 강화 칸</small>' : ''}${combatSummons ? `<small>펜타킬 ${combatSummons.count >= 7 ? '강철의 여인과 망령은 전투 중 소환됩니다.' : '망령은 전투 중 소환됩니다.'}</small>` : ''}`;
  $('.field-title [data-level]').innerHTML = levelOptions();
  $('#board').innerHTML = boardRows((row,column) => {
    const index = row * 7 + column;
    const unit = state.board[index];
    const champ = unit && data.champions[unit.id];
    const piece = inSlot.get(index);
    const spot = spotlight?.slot === index;
    const inBeachRange = beach.has(index);
    const focusClass = unit && focusedTrait ? (Object.hasOwn(unitTraits(unit),focusedTrait) ? 'trait-match' : 'trait-muted') : '';
    const recommended = rowHint !== null && !unit && !piece && (rowHint === 0 ? row === 0 : row >= 2);
    const label = `${row+1}행 ${column+1}열 ${champ ? `${champ.name} ${unit.stars}성` : piece?.name || '빈 칸'}${inBeachRange ? ' · 비치 팝 강화 칸' : ''}`;
    const equipment = unit ? unit.items.map((id,slot) => miniItem(id,`data-item-slot="${slot}" data-cell="${index}" draggable="true"`)).join('') : piece?.items.map(id => miniItem(id)).join('');
    return `<div class="hex ${selected === index || (piece && selectedSummon === piece.id) ? 'is-selected' : ''} ${recommended ? 'suggested' : ''} ${piece ? 'summoned' : ''} ${spot ? 'spotlit' : ''} ${inBeachRange ? 'beach-range' : ''} ${champ && inBeachRange ? 'beach-buffed' : ''} ${focusClass}" data-hex="${index}" ${spot ? 'data-spotlight' : ''} ${piece ? `data-piece-type="${piece.type}"` : ''} style="--cost:${palette[champ?.cost] || (piece ? '#8cbbf2' : '#43536a')}">
      <button class="hex-hit" aria-label="${escape(label)}" ${champ ? `draggable="true" ${attr('champions',unit.id,unit.stars)}` : piece ? `data-summon="${piece.id}" draggable="true" ${attr('traits',piece.trait)}` : ''}>
        ${tilePortrait(unit,piece,recommended)}
      </button>${piece?.type === 'instrument' ? instrumentPicker(piece) : ''}${equipment ? `<div class="hex-items">${equipment}</div>` : ''}${spot ? '<button class="spotlight" data-summon="spotlight-1" aria-label="스포트라이트 이동" draggable="true">✦</button>' : ''}
    </div>`;
  });
  $('#unit-count').textContent = `${state.board.filter(Boolean).length}명`;
  if (focusedHex !== null) $(`[data-hex="${focusedHex}"] .hex-hit`)?.focus({preventScroll:true});
  const help = guide ? '사거리 기준 추천 위치입니다. 챔피언을 선택하거나 끌어 보세요.' : '목록에서 챔피언을 클릭하거나 끌어 배치하세요. 오른쪽 클릭으로 제거할 수 있습니다.';
  const starButtons = [1,2,3,4].map(n => `<button data-star="${n}" aria-pressed="${chosen?.stars === n}">${n}성</button>`).join('');
  $('#board-controls').innerHTML = selectedSummon
    ? '<span>추가 기물을 옮길 칸을 선택하세요.</span><button data-action="cancel-summon">취소</button>'
    : pendingItem
    ? `<strong>${escape(data.items[pendingItem].name)}</strong>을 장착할 챔피언을 선택하세요. <button data-action="cancel-item">취소</button>`
    : chosen
      ? `<strong>${escape(data.champions[chosen.id].name)}</strong> ${starButtons}<button class="${chosen.core ? 'selected-core' : ''}" data-action="core" aria-pressed="${chosen.core}">${chosen.core ? '핵심 해제' : '핵심 지정'}</button><button data-action="unit-detail">상세</button><button data-action="remove-unit">제거</button>${guide ? '<span>사거리 기준 추천</span>' : ''}`
      : focusedTrait
        ? `<strong>${escape(data.traits[focusedTrait].name)} 강조 중</strong><button data-action="focus-detail">특성 상세</button><button data-action="clear-trait">강조 해제</button>`
        : `<span>${help}</span>`;
  $('[data-action="undo"]').disabled = !undo.length;
  $('[data-action="redo"]').disabled = !redo.length;
  $('[data-action="guide"]').setAttribute('aria-pressed', guide);
}

function instrumentPicker(piece) {
  const slot = piece.id === 'instrument-1' ? 0 : 1;
  return `<button class="instrument-picker" data-instrument-picker="${slot}" aria-label="${piece.name} 악기 바꾸기" title="악기 바꾸기">⌄</button>`;
}

function renderInspector() {
  const traits = traitSummary();
  $('#trait-count').textContent = `${traits.filter(row => row.tier).length}개 활성`;
  const list = $('#traits');
  const scroll = list.scrollTop;
  list.innerHTML = traits.length ? traits.map(({id,count,trait,tier}) => {
    const levels = trait.breakpoints.map(level => `<span${level === tier ? ' class="trait-step-current"' : ''}>${level.min}</span>`).join('<span class="trait-step-divider"> / </span>');
    const status = tier ? '활성' : '미활성';
    return `<button class="trait ${tier ? 'active' : ''}" data-trait-focus aria-pressed="${focusedTrait === id}" ${attr('traits',id,count)} style="--tier:${traitColors[tier?.style] || '#b4c0ba'}">
      <span class="trait-icon">${image(trait.icon)}</span>
      <span class="trait-info"><strong title="${escape(trait.name)}">${escape(trait.name)}</strong>${levels ? `<small class="trait-steps">${levels}</small>` : ''}</span>
      <span class="trait-state"><b>${count}</b><small>${status}</small></span>
    </button>`;
  }).join('') : '<div class="empty">보드에 챔피언을 배치하면 특성이 표시됩니다.</div>';
  list.scrollTop = scroll;
  const core = state.board.flatMap((unit,index) => unit?.core ? [{unit,index}] : []);
  $('#core-count').textContent = `${core.length}명`;
  $('#core').innerHTML = core.length ? `<div class="core-list">${core.map(({unit,index}) => {
    const champ = data.champions[unit.id];
    return `<div class="core-row"><button aria-label="${escape(champ.name)} 선택" data-core-select="${index}" ${attr('champions',unit.id,unit.stars)}>${image(champ.icon)}</button><span>${escape(champ.name)}</span>${unit.items.map(id => miniItem(id)).join('')}<button aria-label="${escape(champ.name)} 핵심 해제" data-core-remove="${index}">×</button></div>`;
  }).join('')}</div>` : '<div class="empty">챔피언을 여기로 끌거나 보드에서 핵심으로 지정하세요.</div>';
  $('#augment-count').textContent = `${state.augments.length}개`;
  $('#chosen-augments').innerHTML = state.augments.length ? `<div class="chosen">${state.augments.map(id => {
    const augment = data.augments[id];
  renderRecommendedAugments();
  renderRecommendedAugments();
    return `<button ${attr('augments',id)} data-augment-remove="${id}" aria-label="${escape(augment.name)} 상세 및 제거">${image(augment.icon)}</button>`;
  }).join('')}</div>` : '<div class="empty">증강체를 클릭하거나 여기로 끌어 추가하세요.</div>';
}

function filterOptions(tab) {
  if (tab === 'items') return itemFilters;
  if (tab === 'augments') return augmentFilters;
  return {all:'전체',1:'1코스트',2:'2코스트',3:'3코스트',4:'4코스트',5:'5코스트',7:'7코스트'};
}

function renderCatalog(preserveScroll = true) {
  const results = $('#catalog');
  const top = preserveScroll ? results.scrollTop : 0;
  const query = normalize(searches[activeTab]);
  $('#clear-search').hidden = !searches[activeTab];
  const currentFilter = filter[activeTab];
  const sorted = Object.entries(data[activeTab]).filter(([id,entry]) => {
    const tags = Object.keys(entry.traits || {}).map(key => data.traits[key]?.name);
    if (query) return [id,entry.name,...tags].some(value => normalize(value).includes(query));
    return currentFilter === 'all' || String(entry.cost || entry.tier || entry.category) === currentFilter;
  }).sort((a,b) => (a[1].cost || 0) - (b[1].cost || 0) || a[1].name.localeCompare(b[1].name,'ko'));
  $('#library-count').textContent = `${sorted.length}개`;
  $('#filters').innerHTML = Object.entries(filterOptions(activeTab)).sort(([a],[b]) => Number(b === 'all') - Number(a === 'all')).map(([key,label]) => `<button data-filter="${key}" aria-pressed="${key === currentFilter && !query}">${label}</button>`).join('');
  results.innerHTML = sorted.length ? sorted.map(([id,entry]) => {
    const picked = pendingItem === id || (activeTab === 'augments' && state.augments.includes(id));
    return `<button class="catalog-entry ${picked ? 'is-picked' : ''}" style="--cost:${palette[entry.cost] || traitColors[entry.tier] || '#425346'}" ${attr(activeTab,id)} data-catalog draggable="true" aria-label="${escape(entry.name)}">
      <span class="portrait">${image(entry.icon, '', true)}${entry.cost ? `<span class="cost">${entry.cost}</span>` : ''}</span><span class="name">${escape(entry.name)}</span></button>`;
  }).join('') : '<p class="no-results">검색 결과가 없습니다.</p>';
  results.scrollTop = top;
}

function render() {
  hideTip();
  renderPlans();
  renderBoard();
  renderInspector();
  renderCatalog();
  renderUnlock();
}

function boardRows(tile) {
  return Array.from({length:4}, (_,row) => `<div class="board-row">${Array.from({length:7}, (_,column) => tile(row,column)).join('')}</div>`).join('');
}

function tilePortrait(unit,piece,recommended = false) {
  const champ = unit && data.champions[unit.id];
  const name = champ?.name || piece?.name;
  return `<span class="hex-face">${image(champ?.icon || piece?.icon)}</span>
    ${unit ? `<span class="stars" aria-hidden="true">${'★'.repeat(unit.stars)}</span>` : ''}
    ${name ? `<span class="hex-name">${escape(name)}</span>` : recommended ? '<span class="placement-score">추천</span>' : ''}`;
}

const buildUnitId = name => `DA_${name}19`;
const buildChampion = name => data.champions[buildUnitId(name)];

function stageBoard(route,stage) {
  const [level,,,roster] = stage;
  const board = emptyState();
  board.level = level;
  const center = [3,2,4,1,5,0,6];
  const front = [0,1,2].flatMap(row => center.map(col => row*7+col));
  const back = [3,2,1].flatMap(row => center.map(col => row*7+col));
  for (const name of roster.split(' ')) {
    const id = buildUnitId(name);
    const champ = data.champions[id];
    const slots = name === 'Graves' ? center.map(col => 14+col).concat(front) : champ.stats?.range >= 3 ? back : front;
    const slot = slots.find(index => !board.board[index]);
    const stars = route.reroll?.includes(name) && level >= route.rerollLevel ? 3 : 2;
    board.board[slot] = {id,stars,items:[],core:name === route.carry};
  }
  const beachPiece = summonLayout(board).find(piece => piece.type === 'instrument');
  if (beachPiece) {
    const carry = board.board.findIndex(unit => unit?.id === buildUnitId(roster.split(' ').includes(route.carry) ? route.carry : 'Ashe'));
    const neighbors = back.filter(slot => !board.board[slot] && beachCoverage([{...beachPiece,slot}]).has(carry));
    if (neighbors.length) board.extras[beachPiece.id] = neighbors[0];
  }
  return board;
}

function openBuildStage(route,stage,craftSet = null) {
  const board = stageBoard(route,stage);
  const items = craftSet?.items || [];
  for (const {id,role} of items) {
    const champion = buildUnitId(role === 0 ? route.carry : route.tank);
    const unit = board.board.find(unit => unit?.id === champion);
    unit.items.push(id);
    (unit.craftedSlots ||= []).push(true);
  }
  const plan = {id:crypto.randomUUID(),name:`${route.name} · ${stage[0]}레벨`,folder:route.folder,type:route.type,board};
  if (craftSet) ownedMaterials = new Map([...craftSet.remaining].filter(([,count]) => count > 0));
  plans.push(plan);
  activatePlan(plan);
  toast(items.length ? `아이템 ${items.length}개를 장착한 새 전장을 열었습니다.` : '빌드업 예시를 새 전장으로 열었습니다.');
  window.scrollTo(0,0);
}

function buildItemRecipe(key) {
  const id = 'DA_' + key;
  const item = data.items[id];
  const recipe = item.recipe.filter(component => data.items[component]);
  const names = recipe.map(component => data.items[component].name).join(' + ');
  return `<div class="build-item-recipe" data-craft-item="${id}"><button data-build-item ${attr('items',id)}>${image(item.icon)}<span>${escape(item.name)}</span></button>
    <span class="build-components" aria-label="조합 재료 ${escape(names)}" title="${escape(names)}">${recipe.map(id => {
      const component = data.items[id];
      return `<span data-craft-component="${id}">${image(component.icon)}${escape(component.name)}</span>`;
    }).join('<span aria-hidden="true">+</span>')}</span><small class="craft-status"></small></div>`;
}

function buildMaterialPicker() {
  const materials = Object.entries(data.items).filter(([,item]) => item.category === 'component');
  return `<section class="build-materials" aria-labelledby="build-materials-heading">
    <header><h3 id="build-materials-heading">가진 재료</h3><button data-build-material-reset>초기화</button></header>
    <div class="build-material-grid">${materials.map(([id,item]) => `<div class="build-material" data-build-material="${id}">
      <button class="material-add" data-build-material-delta="1" aria-label="${escape(item.name)} 1개 추가" title="${escape(item.name)} 추가">${image(item.icon)}<span>${escape(item.name)}</span><b data-material-count>0</b></button>
      <button class="material-remove" data-build-material-delta="-1" aria-label="${escape(item.name)} 1개 빼기" title="${escape(item.name)} 빼기">−</button>
    </div>`).join('')}</div>
    <p id="build-material-summary" aria-live="polite"></p>
  </section>`;
}

function suggestCraftingSets(route) {
  const slots = route.items.flatMap((items,role) => items.map(pair => pair.map((key,index) => ({
    id:'DA_' + key,role,recommended:index === 0,
  }))));
  const sets = [];
  function choose(slot,remaining,items,recommended) {
    if (slot === slots.length) {
      if (items.length) sets.push({items,recommended,remaining});
      return;
    }
    choose(slot+1,remaining,items,recommended);
    for (const option of slots[slot]) {
      const recipe = data.items[option.id].recipe;
      if (!recipe.length) continue;
      const next = new Map(remaining);
      for (const id of recipe) next.set(id,(next.get(id) || 0)-1);
      if (recipe.some(id => next.get(id) < 0)) continue;
      choose(slot+1,next,[...items,option],recommended + Number(option.recommended));
    }
  }
  choose(0,ownedMaterials,[],0);
  sets.sort((a,b) => b.items.length-a.items.length || b.recommended-a.recommended);
  return sets.filter(set => set.items.length === sets[0].items.length).slice(0,3);
}

function renderCraftingSets() {
  const result = $('#build-craft-sets');
  if (!ownedMaterials.size) {
    result.innerHTML = '<p>가진 재료를 선택하면 함께 만들 수 있는 조합을 보여드립니다.</p>';
    return;
  }
  const route = buildRoutes.find(entry => entry.id === buildRouteId);
  const sets = suggestCraftingSets(route);
  result.innerHTML = sets.length ? `<ol>${sets.map(({items,remaining},index) => {
    const leftovers = [...remaining].filter(([,count]) => count > 0).map(([id,count]) => `${data.items[id].name} ×${count}`);
    return `<li><strong>${index === 0 ? '우선 조합' : '다른 조합'} · ${items.length}개</strong>
      <div class="craft-set-items">${[route.carry,route.tank].map((name,role) => {
        const options = items.filter(item => item.role === role);
        return options.length ? `<div><span>${escape(buildChampion(name).name)}</span>${options.map(({id}) => `<button data-build-item ${attr('items',id)}>${image(data.items[id].icon)}${escape(data.items[id].name)}</button>`).join('')}</div>` : '';
      }).join('')}</div><small>남는 재료 · ${leftovers.length ? escape(leftovers.join(', ')) : '없음'}</small>
      <button class="craft-set-equip" data-equip-craft-set="${index}">전장에 장착</button></li>`;
  }).join('')}</ol>` : '<p>이 덱의 추천·대체 목록에서 지금 만들 수 있는 아이템이 없습니다.</p>';
}

function refreshBuildCrafting() {
  const guide = $('#build-guide');
  for (const material of guide.querySelectorAll('[data-build-material]')) {
    const count = ownedMaterials.get(material.dataset.buildMaterial) || 0;
    $('[data-material-count]',material).textContent = count;
    $('[data-build-material-delta="-1"]',material).disabled = count === 0;
    material.classList.toggle('has-material',count > 0);
  }
  let available = 0;
  for (const card of guide.querySelectorAll('[data-craft-item]')) {
    const components = [...card.querySelectorAll('[data-craft-component]')];
    const remaining = new Map(ownedMaterials);
    const missing = [];
    for (const piece of components) {
      const id = piece.dataset.craftComponent;
      const count = remaining.get(id) || 0;
      piece.classList.toggle('missing-material',count === 0);
      if (count) remaining.set(id,count-1);
      else missing.push(data.items[id].name);
    }
    const craftable = components.length > 0 && missing.length === 0;
    card.classList.toggle('can-craft',craftable);
    $('.craft-status',card).textContent = craftable ? '제작 가능' : `부족 · ${missing.join(' + ')}`;
    available += Number(craftable);
  }
  $('#build-material-summary').textContent = ownedMaterials.size
    ? `제작 가능 ${available}개 · 각 아이템을 하나씩 만들 때 기준입니다.`
    : '재료를 누르면 1개 추가됩니다. 같은 재료가 두 개라면 두 번 누르세요.';
  renderCraftingSets();
}

function renderBuilds() {
  $('#build-starters').innerHTML = buildStarters.map(name => {
    const champ = buildChampion(name);
    return `<button class="build-starter" data-build-starter="${name}" aria-pressed="${buildStarter === name}" style="--cost:${palette[champ.cost]}">
      <span>${image(champ.icon)}</span><strong>${escape(champ.name)}</strong><small>${champ.cost}코스트</small></button>`;
  }).join('');
  for (const button of $('#build-filters').querySelectorAll('button')) {
    button.setAttribute('aria-pressed',button.dataset.buildFilter === buildFilter);
  }
  const routes = buildRoutes.filter(route => route.starts.includes(buildStarter) && (buildFilter === 'all' || route.folder === buildFilter));
  const route = routes.find(route => route.id === buildRouteId) || routes[0];
  buildRouteId = route?.id;
  $('#build-routes').innerHTML = routes.map(option => `<button class="build-route" data-build-route="${option.id}" aria-pressed="${option === route}">
    ${image(buildChampion(option.carry).icon)}<span><strong>${option.name}</strong><small>${folders[option.folder]} · ${option.rerollLevel ? `${option.rerollLevel}레벨 리롤` : '8레벨 전환'}</small></span></button>`).join('');
  if (!route) {
    $('#build-guide').innerHTML = '<p class="empty">이 기물의 해당 유형 예시가 없습니다. 전체 보기를 선택해 주세요.</p>';
    return;
  }
  const loadouts = [route.carry,route.tank].map((name,index) => `<div class="build-loadout">
    <h4>${index === 0 ? '캐리' : '탱커'} · ${escape(buildChampion(name).name)}</h4>
    <div class="build-item-list"><div class="build-recipe-labels"><span>추천</span><span>대체</span></div>
      ${route.items[index].map(([recommended,alternative]) => `<div class="build-recipe-pair">${buildItemRecipe(recommended)}${buildItemRecipe(alternative)}</div>`).join('')}
    </div></div>`).join('');
  const [timing,rollNote] = route.roll;
  const shredNote = route.items[0].some(([key]) => key === 'LastWhisper')
    ? '<p class="build-alternative-note">최후의 속삭임 대신 거인 학살자를 쓰려면 다른 기물에 방어력 감소를 챙기세요.</p>'
    : '';
  $('#build-guide').innerHTML = `<header class="build-guide-head"><div><h2>${route.name}</h2><p>${route.note}</p></div></header>
    ${buildMaterialPicker()}
    <section class="build-craft-sets" aria-labelledby="build-craft-sets-heading"><h3 id="build-craft-sets-heading">한 번에 만들 수 있는 조합</h3><div id="build-craft-sets" aria-live="polite"></div></section>
    <div class="build-advice"><section><h3>추천 아이템과 재료</h3>${loadouts}${shredNote}</section>
      <section><h3>${route.folder === 'reroll' ? '리롤 타이밍' : '전환 리롤 타이밍'}</h3><strong class="build-roll-timing">${timing}</strong><p>${rollNote}</p></section></div>
    <ol class="build-stages">${route.stages.map((stage,index) => {
      const [level,title,note,roster] = stage;
      const units = roster.split(' ');
      const previous = route.stages[index-1]?.[3].split(' ') || units;
      const changed = units.filter(name => !previous.includes(name));
      const removed = previous.filter(name => !units.includes(name));
      const traits = traitSummary(stageBoard(route,stage)).filter(trait => trait.tier);
      return `<li class="build-stage"><header><div><span class="build-level">${level}레벨</span><h3>${title}</h3></div><button data-build-open="${route.id}" data-build-level="${level}">전장 만들기</button></header>
        <p>${note}</p><div class="build-roster">${units.map(name => {
          const champ = buildChampion(name);
          return `<div class="build-unit${changed.includes(name) ? ' is-added' : ''}" style="--cost:${palette[champ.cost]}">${image(champ.icon)}<span>${escape(champ.name)}</span>${changed.includes(name) ? '<b aria-label="새로 추가">+</b>' : ''}</div>`;
        }).join('')}</div>
        ${removed.length ? `<p class="build-removed">교체 · ${removed.map(name => escape(buildChampion(name).name)).join(', ')}</p>` : ''}
        <div class="build-traits" aria-label="활성 특성">${traits.map(({trait,tier}) => `<span>${image(trait.icon)} ${escape(trait.name)} ${tier.min}</span>`).join('')}</div></li>`;
    }).join('')}</ol>
    <p class="build-footnote">세트 19 연습용 예시 · 기물 수급과 아이템에 따라 전환 시점을 조절하세요.</p>`;
  refreshBuildCrafting();
}

function renderPatchSummary(data) {
  const latest = data.updates[0];
  const isCurated = data.version === '19.1' && latest.date === '2026-12-08';
  $('#patch-curated').hidden = !isCurated;
  $('#patch-live').hidden = isCurated;
  if (!isCurated) {
    $('#patch-live').innerHTML = `<header class="patch-header">
      <time datetime="${escape(latest.date)}">${escape(latest.date)}</time>
      <h2>${escape(data.version)} 패치</h2>
    </header>
    <div class="patch-groups">${latest.groups.map(group => `<section><h3>${escape(group.label)} <small>${group.count}건</small></h3>
      ${group.examples.length ? `<ul>${group.examples.map(example => `<li><strong>${escape(example.name)}</strong> ${example.metric ? `${escape(example.metric)} ` : ''}${escape(example.from)} → ${escape(example.to)}</li>`).join('')}</ul>` : ''}
    </section>`).join('')}</div>`;
  }
  const original = new URL(latest.url);
  if (original.origin !== 'https://teamfighttactics.leagueoflegends.com') throw Error('Unexpected patch source');
  $('#patch-original-link').href = original.href;
  $('#patch-original-link').textContent = `라이엇 사이트에서 열기 (${latest.locale === 'ko-kr' ? '한국어' : '영문'})`;
  if ($('#patch-original').open) renderPatchOriginal();
  $('#patch-status').textContent = isCurated ? '라이엇 최신 공지 확인됨' : '라이엇 공식 공지에서 자동 요약';
}

function renderPatchOriginal() {
  const container = $('#patch-original-frame');
  const url = $('#patch-original-link').href;
  if (container.firstElementChild?.src === url) return;
  const frame = document.createElement('iframe');
  frame.title = '라이엇 공식 패치 노트 원문';
  frame.sandbox = 'allow-scripts allow-same-origin allow-popups';
  frame.referrerPolicy = 'no-referrer';
  frame.src = url;
  container.replaceChildren(frame);
}

function checkPatchNotes() {
  if (activeView !== 'patches' || document.hidden || patchRequest || Date.now() - lastPatchCheck < patchRefreshMs) return;
  lastPatchCheck = Date.now();
  patchRequest = fetch('./api/patch-notes', {cache:'no-store'})
    .then(response => {
      if (!response.ok) throw Error('Patch API unavailable');
      return response.json();
    })
    .then(data => {
      renderPatchSummary(data);
      officialPatch = data;
    })
    .catch(() => {
      $('#patch-status').textContent = officialPatch
        ? '최신 공지 확인에 실패했습니다. 마지막으로 확인한 요약을 표시합니다.'
        : '최신 공지 확인에 실패했습니다. 저장된 19.1 요약을 표시합니다.';
    })
    .finally(() => { patchRequest = null; });
}

function setView(view) {
  activeView = view;
  $('#builds-view').hidden = view !== 'builds';
  $('#board-view').hidden = view !== 'board';
  $('#unlock-view').hidden = view !== 'unlocks';
  $('#patch-view').hidden = view !== 'patches';
  $('.page-heading').hidden = view === 'builds';
  $('.page-actions').hidden = view === 'patches';
  $('#view-heading').textContent = {board:'전장 배치',unlocks:'해금 가이드',patches:'패치 노트'}[view];
  for (const button of document.querySelectorAll('.sidebar [data-view]')) {
    if (button.dataset.view === view) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
  clearInterval(patchTimer);
  if (view === 'patches') {
    checkPatchNotes();
    patchTimer = setInterval(checkPatchNotes,patchRefreshMs);
  }
  if (view === 'builds') renderBuilds();
  renderUnlock();
}

function setTab(tab) {
  activeTab = tab;
  for (const button of document.querySelectorAll('[data-tab]')) button.setAttribute('aria-pressed',button.dataset.tab === tab);
  for (const button of document.querySelectorAll('[data-library]')) {
    if (button.dataset.library === tab) button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  }
  const search = $('#search');
  search.value = searches[tab];
  search.placeholder = {champions:'챔피언 또는 특성 검색',items:'아이템 검색',augments:'증강체 검색'}[tab];
  renderCatalog(false);
}

function place(id, index) {
  const target = index ?? (selected !== null && !state.board[selected] ? selected : state.board.indexOf(null));
  if (target < 0) return toast('보드가 가득 찼습니다.');
  if (state.board[target]) return toast('빈 칸에 새 챔피언을 배치하세요.');
  selected = target;
  pendingItem = null;
  edit(next => { next.board[target] = {id,stars:2,items:[],core:false}; });
}

function move(from,to) {
  if (!isUnit(from) || from === to) return;
  selected = to;
  edit(next => { [next.board[from],next.board[to]] = [next.board[to],next.board[from]]; });
}

function equip(index,id,origin) {
  if (!isUnit(index)) return toast('아이템을 장착할 챔피언을 선택하세요.');
  if (origin?.index === index) return;
  const unit = state.board[index];
  const item = data.items[id];
  if (unit.items.length >= 3) return toast('아이템은 챔피언마다 3개까지 장착할 수 있습니다.');
  if (item.unique && unit.items.includes(id)) return toast('고유 아이템은 중복 장착할 수 없습니다.');
  pendingItem = null;
  selected = index;
  edit(next => {
    const from = origin && next.board[origin.index];
    const crafted = from?.craftedSlots?.[origin.slot] === true;
    if (from) removeEquipment(from,origin.slot);
    const to = next.board[index];
    if (crafted && !to.craftedSlots) to.craftedSlots = to.items.map(() => false);
    to.items.push(id);
    to.craftedSlots?.push(crafted);
  });
}

function removeEquipment(unit,slot) {
  unit.items.splice(slot,1);
  unit.craftedSlots?.splice(slot,1);
}

function addAugment(id) {
  if (state.augments.includes(id)) return toast('이미 추가한 증강체입니다.');
  edit(next => { next.augments.push(id); }

function getRecommendedAugments() {
  // 현재 보드의 챔피언과 특성을 기반으로 추천 증강체 수집
  const recommended = new Set();
  const champions = new Set();
  const traits = new Set();
  
  // 보드의 모든 챔피언 수집
  state.board.forEach(id => {
    if (id && data.champions[id]) {
      champions.add(id);
      const champion = data.champions[id];
      if (champion.traits) {
        Object.keys(champion.traits).forEach(t => traits.add(t));
      }
    }
  });
  
  // 챔피언별 추천 증강체 추가
  champions.forEach(cId => {
    if (augmentRecommendationsByChampion[cId]) {
      augmentRecommendationsByChampion[cId].forEach(aId => {
        if (!state.augments.includes(aId) && data.augments[aId]) {
          recommended.add(aId);
        }
      });
    }
  });
  
  // 특성별 추천 증강체 추가
  traits.forEach(tId => {
    if (augmentRecommendationsByTrait[tId]) {
      augmentRecommendationsByTrait[tId].forEach(aId => {
        if (!state.augments.includes(aId) && data.augments[aId]) {
          recommended.add(aId);
        }
      });
    }
  });
  
  // 추천 목록이 비어있으면 공통 추천 증강체 반환
  if (recommended.size === 0) {
    universalAugments.forEach(aId => {
      if (!state.augments.includes(aId) && data.augments[aId]) {
        recommended.add(aId);
      }
    });
  }
  
  return Array.from(recommended).slice(0, 5); // 최대 5개까지만 반환
}

function renderRecommendedAugments() {
  const recommended = getRecommendedAugments();
  const container = $('#recommended-augments');
  
  if (!container) return;
  
  if (recommended.length === 0) {
    container.innerHTML = '<div class="empty">추천 증강체가 없습니다</div>';
    return;
  }
  
  container.innerHTML = `<div class="recommended">${recommended.map(id => {
    const augment = data.augments[id];
    return `<button ${attr('augments',id)} class="recommended-aug" aria-label="${escape(augment.name)} 추가" title="${escape(augment.name)}">${image(augment.icon)}</button>`;
  }).join('')}</div>`;
}
);
}

function chooseCell(index) {
  if (selectedSummon) return moveSummon(selectedSummon,index);
  if (pendingItem) return equip(index,pendingItem);
  if (!state.board[index] && isUnit(selected)) return move(selected,index);
  selected = selected === index ? null : index;
  renderBoard();
}

function removeUnit(index) {
  if (!isUnit(index)) return;
  if (selected === index) selected = null;
  edit(next => { next.board[index] = null; });
}

function details(type,id,count = 0) {
  const entry = data[type][id];
  if (!entry) return '';
  const title = `<h3>${escape(entry.name)}</h3>`;
  let body = '';
  if (type === 'champions') {
    const traits = Object.keys(entry.traits).map(key => data.traits[key]?.name).filter(Boolean).join(' · ');
    const spell = entry.spell ? `<p><strong>${escape(entry.spell)}</strong>${entry.stats?.mana ? ` · 마나 ${entry.stats.initialMana || 0}/${entry.stats.mana}` : ''}</p>` : '';
    const recommend = entry.recommend.map(key => data.items[key]).filter(Boolean);
    body = `${image(entry.splash).replace('<img ','<img class="splash" ')}${title}<small>${entry.cost}코스트${count ? ` · ${count}성` : ''} · ${escape(spellRoles[entry.role] || '')} · ${escape(traits)}</small>
      ${spell}<p>${escape(entry.description)}</p>
      ${entry.unlock.length ? `<p>해금 조건 · ${entry.unlock.map(escape).join(' / ')}</p>` : ''}
      ${renderChampionStats(id)}
      ${recommend.length ? `<div class="detail-icons">추천 아이템 ${recommend.map(item => image(item.icon,item.name)).join('')}</div>` : ''}`;
  } else if (type === 'traits') {
    body = `${title}<p>${escape(entry.description)}</p>
      ${entry.levels.map(level => `<p class="${count >= level.count ? 'reached' : ''}">${escape(level.description)}</p>`).join('')}
      <div class="detail-icons">${entry.units.filter(key => data.champions[key]).map(key => image(data.champions[key].icon,data.champions[key].name)).join('')}</div>`;
  } else {
    const typeName = type === 'augments' ? augmentFilters[entry.tier] : itemFilters[entry.category];
    body = `${image(entry.icon).replace('<img ','<img class="item-icon" ')}${title}<small>${escape(typeName)}</small>${entry.stats ? `<p>${escape(entry.stats)}</p>` : ''}<p>${escape(entry.description)}</p>
      ${entry.recipe?.length ? `<div class="detail-icons">조합 재료 ${entry.recipe.map(key => data.items[key] ? image(data.items[key].icon,data.items[key].name) : '').join(' + ')}</div>` : ''}`;
  }
  return `<div class="detail-content">${body}</div>`;
}

function hideTip() {
  tooltip.hidden = true;
}

function showTip(event, element) {
  if (dragging || dialog.open || event.pointerType === 'touch') return;
  const {detail,key,count} = element.dataset;
  tooltip.innerHTML = details(detail,key,Number(count));
  tooltip.hidden = false;
  positionTip(element);
}

function positionTip(anchor) {
  const bounds = anchor.getBoundingClientRect();
  const w = tooltip.offsetWidth;
  const h = tooltip.offsetHeight;
  const left = bounds.right + w + 18 <= innerWidth ? bounds.right + 8 : Math.max(9,bounds.left - w - 8);
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${Math.max(9,Math.min(bounds.top,innerHeight - h - 9))}px`;
}

function showDialog(title, body) {
  hideTip();
  $('#dialog-title').textContent = title;
  $('#dialog-body').innerHTML = body;
  dialog.showModal();
}

function openDetail(element, removable = false) {
  const {detail,key,count,cell,itemSlot} = element.dataset;
  const remove = removable
    ? `<button data-action="remove-augment" data-key="${key}">증강체 제거</button>`
    : itemSlot !== undefined
      ? `<button data-action="remove-item" data-cell="${cell}" data-slot="${itemSlot}">아이템 제거</button>`
      : '';
  showDialog(data[detail][key].name, details(detail,key,Number(count)) +
    (remove ? `<div class="dialog-actions">${remove}</div>` : ''));
}

async function copy(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    toast(message);
  } catch {
    const input = $('input[data-copy-value]', dialog);
    if (input) { input.focus(); input.select(); }
    toast('선택한 내용을 직접 복사하세요.');
  }
}

async function exportPng() {
  const button = $('[data-action="export"]');
  button.disabled = true;
  button.textContent = 'PNG 만드는 중…';
  const snapshot = structuredClone(state);
  const name = currentPlan().name;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1440;
    canvas.height = 830;
    const ctx = canvas.getContext('2d');
    const illustration = url => new Promise(resolve => {
      if (!url) return resolve(null);
      const img = new Image();
      const timeout = setTimeout(() => resolve(null), 3000);
      img.crossOrigin = 'anonymous';
      img.onload = () => { clearTimeout(timeout); resolve(img); };
      img.onerror = () => { clearTimeout(timeout); resolve(null); };
      img.src = url;
    });
    const units = snapshot.board.filter(Boolean);
    const pieces = summonLayout(snapshot);
    const beach = beachCoverage(pieces);
    const paths = [...new Set([
      ...units.flatMap(unit => [data.champions[unit.id].icon,...unit.items.map(id => data.items[id].icon)]),
      ...snapshot.augments.map(id => data.augments[id].icon),
      ...pieces.flatMap(piece => [piece.icon,...piece.items.map(id => data.items[id].icon)]),
    ])];
    const sprites = new Map(await Promise.all(paths.map(async url => [url,await illustration(url)])));
    const label = (value,x,y,size,color = '#f2f2e8',align = 'left') => {
      ctx.font = `700 ${size}px sans-serif`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(value,x,y);
    };
    ctx.fillStyle = '#111723'; ctx.fillRect(0,0,1440,830);
    ctx.font = '700 46px sans-serif';
    ctx.fillStyle = '#f2f2e8';
    ctx.textAlign = 'left';
    ctx.fillText(name,54,72,1320);
    label(`TFT 세트 19  ·  ${units.length}명`,57,109,24,'#ffc878');
    ctx.fillStyle = '#1d2b41'; ctx.fillRect(48,134,1020,616);
    label('특성',1100,166,28);
    traitSummary(snapshot).slice(0,12).forEach((row,index) => label(`${row.count}  ${row.trait.name}`,1100,204+index*32,20,row.tier ? '#ffc878' : '#aebcce'));
    snapshot.board.forEach((unit,index) => {
      const piece = pieces.find(entry => !entry.overlay && entry.slot === index);
      const spotlight = pieces.some(entry => entry.overlay && entry.slot === index);
      const inBeachRange = beach.has(index);
      const row = Math.floor(index/7);
      const x = 69 + index%7*130 + (row%2)*65;
      const y = 161 + row*142;
      const points = [[62,0],[117,30],[117,99],[62,130],[7,99],[7,30]];
      ctx.save();
      ctx.beginPath(); points.forEach(([dx,dy],i) => i ? ctx.lineTo(x+dx,y+dy) : ctx.moveTo(x+dx,y+dy)); ctx.closePath();
      ctx.fillStyle = inBeachRange ? '#254b76' : '#24344c'; ctx.fill();
      if (unit) {
        const champ = data.champions[unit.id];
        const sprite = sprites.get(champ.icon);
        ctx.save(); ctx.clip();
        if (sprite) ctx.drawImage(sprite,x,y,124,124);
        const gradient = ctx.createLinearGradient(0,y+38,0,y+118);
        gradient.addColorStop(0,'transparent'); gradient.addColorStop(1,'#08130e');
        ctx.fillStyle = gradient; ctx.fillRect(x,y,124,124);
        label(champ.name.split(' · ')[0],x+62,y+91,15,'#fff','center');
        label('★'.repeat(unit.stars),x+62,y+22,16,'#ffe293','center');
        ctx.restore();
      }
      if (piece) {
        const sprite = sprites.get(piece.icon);
        ctx.save(); ctx.clip();
        if (sprite && piece.type === 'instrument') {
          const height = 91 * sprite.naturalHeight / sprite.naturalWidth;
          ctx.drawImage(sprite,x+16,y+50-height/2,91,height);
        } else if (sprite) {
          ctx.drawImage(sprite,x,y,124,130);
        }
        const gradient = ctx.createLinearGradient(0,y+53,0,y+106);
        gradient.addColorStop(0,'transparent'); gradient.addColorStop(1,'#111824e8');
        ctx.fillStyle = gradient; ctx.fillRect(x,y+53,124,77);
        label(piece.name,x+62,y+91,14,'#f3f7ff','center');
        ctx.restore();
      }
      if (unit && inBeachRange) {
        ctx.strokeStyle = '#56aaff';
        ctx.lineWidth = 9;
        ctx.stroke();
      }
      ctx.strokeStyle = spotlight ? '#ffcf75' : unit ? palette[data.champions[unit.id].cost] : piece ? '#8cbbf2' : inBeachRange ? '#66adfe' : '#4f6581';
      ctx.lineWidth = unit || piece || spotlight ? 3 : 1;
      ctx.stroke();
      ctx.restore();
      const equipped = unit?.items || piece?.items || [];
      equipped.forEach((id,slot) => {
        const sprite = sprites.get(data.items[id].icon);
        if (sprite) ctx.drawImage(sprite,x+62-equipped.length*12+slot*24,y+97,21,21);
      });
      if (spotlight) label('✦',x+105,y+64,16,'#ffcf75','center');
      if (unit?.core) label('◆',x+62,y+124,14,'#c8ed9c','center');
    });
    if (snapshot.augments.length) {
      label('증강체',1100,644,24);
      snapshot.augments.slice(0,14).forEach((id,index) => {
        const sprite = sprites.get(data.augments[id].icon);
        if (sprite) ctx.drawImage(sprite,1100+index%7*38,665+Math.floor(index/7)*38,31,31);
      });
    }
    label('게임 데이터 및 이미지 © Riot Games',54,795,16,'#9aafa5');
    const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/png'));
    if (!blob) throw Error('PNG encoding failed');
    const url = URL.createObjectURL(blob);
    const filename = name.replace(/[\\/:*?"<>|]/g,'-').trim();
    const download = Object.assign(document.createElement('a'), {href:url,download:`TFT-${filename}.png`});
    download.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    toast('전장 이미지를 저장했습니다.');
  } catch {
    toast('이미지를 저장하지 못했습니다. 다시 시도해 주세요.');
  } finally {
    button.disabled = false;
    button.textContent = 'PNG 저장';
  }
}

function exampleBoard() {
  const next = emptyState();
  const specs = [
    [3,'Nasus',['DA_GargoyleStoneplate']],
    [8,'Thresh',[]],
    [9,'Galio',[]],
    [10,'KSante',[]],
    [14,'Smeech',[]],
    [15,'Pyke',['DA_HandOfJustice']],
    [17,'Vladimir',[]],
    [21,'Jhin',['DA_InfinityEdge','DA_LastWhisper']],
    [27,'Lucian',[]],
  ];
  for (const [slot,name,items] of specs) {
    next.board[slot] = {id:`DA_${name}19`,stars:2,items,core:name === 'Jhin' || name === 'Nasus'};
  }
  return next;
}

function loadExample() {
  selected = null;
  pendingItem = null;
  selectedSummon = null;
  apply(exampleBoard());
  toast('예시 조합을 불러왔습니다.');
}

function loadSmeechExample() {
  const next = emptyState();
  next.level = 9;
  unlockExample.forEach((id,index) => { next.board[index] = {id,stars:2,items:[],core:false}; });
  selected = pendingItem = selectedSummon = null;
  apply(next);
  setView('board');
  window.scrollTo(0,0);
  toast('스미치 해금 예시를 불러왔습니다.');
}

const actions = {
  account() {
    showDialog('내 계정',`<p>덱은 계정에 저장한 뒤 다른 기기에서 같은 계정으로 열 수 있습니다.</p>
      <div class="dialog-actions account-actions">
        <button data-action="import-device">이 기기 덱 가져오기</button>
        <button data-action="reload-account">계정 덱 다시 불러오기</button>
        ${cloudAccount.provider === 'google' ? '<button id="account-sign-out">Google 로그아웃</button>' : '<a class="account-sign-in" id="account-sign-out" target="_top" href="/signout-with-chatgpt?return_to=%2F">로그아웃</a>'}
      </div>`);
    $('#account-sign-out').addEventListener('click',event => {
      if (cloudAccount.saving || cloudAccount.loading ||
          (unsavedAccountBuilds() && !window.confirm('저장하지 않은 변경을 지우고 로그아웃할까요?'))) {
        event.preventDefault();
        return;
      }
      if (cloudAccount.provider === 'google') {
        event.preventDefault();
        signOutGoogle();
      } else window.removeEventListener('beforeunload',warnUnsavedAccountBuilds);
    });
  },
  'save-account':saveAccountBuilds,
  'reload-account':reloadAccountBuilds,
  'import-device':importDeviceBuilds,
  'new-plan'() { if (state) planDialog(); },
  'plan-menu'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    if (plan) planMenu(plan);
  },
  'edit-plan'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    if (!plan) return;
    dialog.close();
    planDialog(plan);
  },
  'duplicate-plan'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    dialog.close();
    if (plan) duplicatePlan(plan);
  },
  'plan-up'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    dialog.close();
    if (plan) movePlanWithinFolder(plan,-1);
  },
  'plan-down'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    dialog.close();
    if (plan) movePlanWithinFolder(plan,1);
  },
  'delete-plan'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    if (!plan) return;
    dialog.close();
    showDialog('전장 삭제',`<p>‘${escape(plan.name)}’ 전장과 저장된 배치를 삭제할까요?</p><div class="dialog-actions"><button data-action="close">취소</button><button class="danger" data-action="confirm-plan-delete" data-target-plan="${escape(plan.id)}">삭제</button></div>`);
  },
  'confirm-plan-delete'(button) {
    const plan = plans.find(entry => entry.id === button.dataset.targetPlan);
    dialog.close();
    if (plan) deletePlan(plan);
  },
  'clear-trait'() { focusedTrait = null; renderBoard(); renderInspector(); },
  'focus-detail'() {
    const trait = traitSummary().find(entry => entry.id === focusedTrait);
    if (trait) showDialog(trait.trait.name,details('traits',trait.id,trait.count));
  },
  help() {
    showDialog('사용 방법', `<p>챔피언을 클릭하면 첫 빈 칸에 배치합니다. 지정한 칸에 놓으려면 빈 칸을 먼저 선택하거나 목록에서 드래그하세요.
      보드 위 챔피언을 서로 바꾸려면 드래그하세요. 챔피언을 선택하고 빈 칸을 눌러 이동할 수도 있습니다.
      아이템과 증강체는 클릭하거나 드래그해 추가합니다. 오른쪽 클릭으로 제거할 수 있습니다.
      챔피언을 선택하면 별 등급 변경, 핵심 지정, 상세 확인을 할 수 있습니다.
      키보드에서는 전장 칸에 초점을 두고 방향키로 이동하세요. Enter로 선택하고 Delete로 선택한 챔피언을 제거할 수 있습니다.</p>`);
  },
  import() {
    showDialog('조합 불러오기', `<form data-import><label>공유 링크 또는 조합 코드<input name="code" placeholder="https://…/#BB19.…" required></label><p>불러온 조합으로 보드가 바뀝니다.</p><div class="dialog-actions"><button class="primary">불러오기</button></div></form>`);
  },
  share() {
    showDialog('조합 공유', `<label>공유 링크<input readonly data-copy-value value="${escape(shareLink())}"></label><p>챔피언 위치, 별 등급, 아이템과 증강체를 함께 공유합니다.</p><div class="dialog-actions">
      <button class="primary" data-action="copy-link">링크 복사</button><button data-action="copy-code">조합 코드 복사</button></div>`);
  },
  'copy-link'() { copy(shareLink(),'공유 링크를 복사했습니다.'); },
  'copy-code'() {
    $('input[data-copy-value]').value = encode(state);
    copy(encode(state),'조합 코드를 복사했습니다.');
  },
  export:exportPng,
  'smeech-example'() {
    if (!state.board.some(Boolean) && !state.augments.length) return loadSmeechExample();
    showDialog('스미치 해금 예시', '<p>현재 조합을 9레벨 예시 조합으로 바꿉니다.</p><div class="dialog-actions"><button data-action="close">취소</button><button class="primary" data-action="confirm-smeech">예시 불러오기</button></div>');
  },
  'confirm-smeech'() { dialog.close(); loadSmeechExample(); },
  demo() {
    if (!state.board.some(Boolean) && !state.augments.length) return loadExample();
    showDialog('예시 조합 불러오기','<p>현재 전장을 예시 조합으로 바꿉니다.</p><div class="dialog-actions"><button data-action="close">취소</button><button class="primary" data-action="confirm-demo">예시 불러오기</button></div>');
  },
  'confirm-demo'() { dialog.close(); loadExample(); },
  guide() { guide = !guide; renderBoard(); },
  undo() { changeHistory(undo,redo); },
  redo() { changeHistory(redo,undo); },
  reset() {
    if (!state.augments.length && !state.board.some(Boolean)) return toast('이미 빈 전장입니다.');
    showDialog('전장 초기화', '<p>배치한 챔피언과 증강체를 모두 제거합니다.</p><div class="dialog-actions"><button data-action="close">취소</button><button class="primary" data-action="confirm-reset">초기화</button></div>');
  },
  'confirm-reset'() { dialog.close(); selected = pendingItem = selectedSummon = null; apply({...emptyState(),level:state.level}); },
  close() { dialog.close(); },
  'cancel-item'() { pendingItem = null; render(); },
  'cancel-summon'() { selectedSummon = null; renderBoard(); },
  'remove-unit'() { removeUnit(selected); },
  'unit-detail'() {
    const unit = state.board[selected];
    if (unit) showDialog(data.champions[unit.id].name, details('champions',unit.id,unit.stars));
  },
  core() {
    if (isUnit(selected)) edit(next => { next.board[selected].core = !next.board[selected].core; });
  },
  'remove-augment'(element) {
    dialog.close();
    edit(next => { next.augments = next.augments.filter(id => id !== element.dataset.key); });
  },
  'remove-item'(element) {
    dialog.close();
    const {cell,slot} = element.dataset;
    if (isUnit(Number(cell))) edit(next => { removeEquipment(next.board[Number(cell)],Number(slot)); });
  },
};

function initEvents() {
  $('#builds-view').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const d = button.dataset;
    if ('buildItem' in d) return openDetail(button);
    if ('equipCraftSet' in d) {
      if (activeView !== 'builds') return;
      const route = buildRoutes.find(entry => entry.id === buildRouteId);
      const set = suggestCraftingSets(route)[Number(d.equipCraftSet)];
      const stage = route.stages.find(([level]) => level === (route.rerollLevel || 8));
      if (!set || !stage) return;
      openBuildStage(route,stage,set);
      return;
    }
    if ('buildMaterialReset' in d) {
      ownedMaterials.clear();
      persistCraftState();
      return refreshBuildCrafting();
    }
    if (d.buildMaterialDelta) {
      const material = button.closest('[data-build-material]');
      const id = material.dataset.buildMaterial;
      const count = (ownedMaterials.get(id) || 0) + Number(d.buildMaterialDelta);
      if (count > 0) ownedMaterials.set(id,count);
      else ownedMaterials.delete(id);
      persistCraftState();
      refreshBuildCrafting();
      if (button.disabled) $('.material-add',material).focus({preventScroll:true});
      return;
    }
    if (d.buildStarter || d.buildFilter || d.buildRoute) {
      if (d.buildStarter) { buildStarter = d.buildStarter; buildFilter = 'all'; }
      if (d.buildFilter) buildFilter = d.buildFilter;
      if (d.buildRoute) buildRouteId = d.buildRoute;
      renderBuilds();
      const attribute = d.buildStarter ? 'data-build-starter' : d.buildFilter ? 'data-build-filter' : 'data-build-route';
      $(`#builds-view [${attribute}][aria-pressed="true"]`)?.focus({preventScroll:true});
      return;
    }
    if (!d.buildOpen) return;
    const route = buildRoutes.find(entry => entry.id === d.buildOpen);
    const stage = route.stages.find(entry => entry[0] === Number(d.buildLevel));
    openBuildStage(route,stage);
  });
  $('#clear-search').addEventListener('click', () => {
    const search = $('#search');
    search.value = '';
    search.dispatchEvent(new Event('input',{bubbles:true}));
    search.focus();
  });
  $('#patch-original').addEventListener('toggle', event => {
    if (event.target.open) renderPatchOriginal();
  });
  document.addEventListener('visibilitychange', checkPatchNotes);
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const d = button.dataset;
    const hex = button.closest('[data-hex]');
    hideTip();
    if (d.action && Object.hasOwn(actions,d.action)) return actions[d.action](button);
    if (!state) return;
    if (d.planId) {
      const plan = plans.find(entry => entry.id === d.planId);
      if (plan && plan.id !== activePlanId) activatePlan(plan);
      return;
    }
    if ('traitFocus' in d) {
      focusedTrait = focusedTrait === d.key ? null : d.key;
      selected = pendingItem = selectedSummon = null;
      renderBoard();
      renderInspector();
      $('#traits')?.querySelector(`[data-key="${CSS.escape(d.key)}"]`)?.focus({preventScroll:true});
      return;
    }
    if (d.instrumentPicker !== undefined) {
      const index = Number(d.instrumentPicker);
      const buttons = Object.entries(instruments[index]).map(([key,name]) => `<button data-instrument-slot="${index}" data-instrument="${key}" aria-pressed="${state.instruments[index] === key}">${image(summonArt(key))}<span>${name}</span></button>`).join('');
      return showDialog(`비치 팝 ${index ? '두 번째' : '첫 번째'} 악기`,`<div class="instrument-options">${buttons}</div>`);
    }
    if (d.instrument) {
      dialog.close();
      selectedSummon = null;
      return edit(next => { next.instruments[Number(d.instrumentSlot)] = d.instrument; });
    }
    if (d.view) {
      const from = activeView;
      if (from === 'board' && d.view === 'patches') boardScrollBeforeNotes = window.scrollY;
      setView(d.view);
      window.scrollTo(0,from === 'patches' && d.view === 'board' ? boardScrollBeforeNotes : 0);
      return;
    }
    if (d.library) {
      setView('board');
      setTab(d.library);
      $('.library').scrollIntoView({block:'nearest'});
      return;
    }
    if (d.suggest) return place(d.suggest);
    if (d.summon) {
      if (hex && selectedSummon && selectedSummon !== d.summon) return moveSummon(selectedSummon,Number(hex.dataset.hex));
      selectedSummon = selectedSummon === d.summon ? null : d.summon;
      selected = pendingItem = null;
      return renderBoard();
    }
    if (d.tab) return setTab(d.tab);
    if (d.filter) {
      filter[activeTab] = d.filter;
      searches[activeTab] = '';
      $('#search').value = '';
      return renderCatalog(false);
    }
    if (d.star && isUnit(selected)) return edit(next => { next.board[selected].stars = Number(d.star); });
    if (d.coreSelect !== undefined) { selected = Number(d.coreSelect); return renderBoard(); }
    if (d.coreRemove !== undefined) return edit(next => { next.board[Number(d.coreRemove)].core = false; });
    if (d.augmentRemove) return openDetail(button,true);
    if ('catalog' in d) {
      if (d.detail === 'champions') return place(d.key);
      if (d.detail === 'augments') return addAugment(d.key);
      if (isUnit(selected)) return equip(selected,d.key);
      pendingItem = d.key;
      return render();
    }
    if (d.detail === 'traits' || button.classList.contains('mini-item')) return openDetail(button);
    if (hex) chooseCell(Number(hex.dataset.hex));
  });

  document.addEventListener('contextmenu', event => {
    const target = event.target.closest('[data-item-slot],[data-hex],[data-augment-remove],[data-catalog]');
    if (!target) return;
    event.preventDefault();
    hideTip();
    const d = target.dataset;
    if (d.itemSlot !== undefined) return edit(next => { removeEquipment(next.board[Number(d.cell)],Number(d.itemSlot)); });
    if (d.hex !== undefined) return removeUnit(Number(d.hex));
    if (d.augmentRemove) return edit(next => { next.augments = next.augments.filter(id => id !== d.augmentRemove); });
    if ('catalog' in d) openDetail(target);
  });

  document.addEventListener('pointerover', event => {
    const target = event.target.closest('[data-detail]');
    if (target && !target.contains(event.relatedTarget)) showTip(event,target);
  });
  document.addEventListener('pointerout', event => {
    const target = event.target.closest('[data-detail]');
    if (target && !target.contains(event.relatedTarget)) hideTip();
  });
  document.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', hideTip);

  $('#search').addEventListener('input', event => {
    searches[activeTab] = event.target.value;
    hideTip();
    renderCatalog(false);
  });
  document.addEventListener('change', event => {
    if (event.target.matches('[data-level]')) edit(next => { next.level = Number(event.target.value); });
  });
  $('#plans').addEventListener('toggle', event => {
    const folder = event.target.dataset.folder;
    if (!folder || !event.target.isConnected) return;
    if (event.target.open) folderOpen.add(folder);
    else folderOpen.delete(folder);
  },true);
  document.addEventListener('submit', event => {
    event.preventDefault();
    if (event.target.matches('[data-plan-form]')) return savePlan(event.target);
    if (!event.target.matches('[data-import]')) return;
    const input = $('input',event.target);
    try {
      const next = decode(input.value);
      selected = pendingItem = selectedSummon = null;
      dialog.close();
      apply(next);
      toast('조합을 불러왔습니다.');
    } catch (error) {
      input.setCustomValidity(error.message);
      input.reportValidity();
      input.addEventListener('input', () => input.setCustomValidity(''), {once:true});
    }
  });

  document.addEventListener('keydown', event => {
    if (activeView !== 'board' || dialog.open || event.target.matches('input,textarea,select,iframe')) return;
    const direction = {ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[event.key];
    if (direction && event.target.matches('.hex-hit') && !event.altKey && !event.metaKey && !event.ctrlKey) {
      const index = Number(event.target.closest('[data-hex]').dataset.hex);
      const row = Math.floor(index / 7) + direction[0];
      const column = index % 7 + direction[1];
      event.preventDefault();
      if (row >= 0 && row < 4 && column >= 0 && column < 7) $(`[data-hex="${row * 7 + column}"] .hex-hit`).focus();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && ['z','y'].includes(event.key.toLowerCase())) {
      event.preventDefault();
      if (event.shiftKey || event.key.toLowerCase() === 'y') actions.redo();
      else actions.undo();
    } else if (event.key === 'Delete' && isUnit(selected)) {
      event.preventDefault();
      removeUnit(selected);
    } else if (event.key === 'Escape') {
      selected = pendingItem = selectedSummon = focusedTrait = null;
      render();
    } else if (event.key === 'F2') {
      const target = event.target.closest('[data-detail]');
      if (target) { event.preventDefault(); openDetail(target); }
    }
  });

  document.addEventListener('dragstart', event => {
    const target = event.target.closest('[draggable="true"]');
    if (!target) return;
    const d = target.dataset;
    if (d.planRow) {
      dragging = {type:'plan',id:d.planRow,folder:target.closest('[data-folder]').dataset.folder};
      target.classList.add('plan-dragging');
      event.dataTransfer.setData('text/plain',d.planRow);
      event.dataTransfer.effectAllowed = 'move';
      return;
    }
    const hex = target.closest('[data-hex]');
    if (d.summon) {
      dragging = {type:'summon',id:d.summon};
    } else if (d.itemSlot !== undefined) {
      dragging = {type:'equipment',id:d.key,index:Number(d.cell),slot:Number(d.itemSlot)};
    } else if (hex) {
      const index = Number(hex.dataset.hex);
      dragging = {type:'unit',index};
      selected = index;
      pendingItem = null;
      markRecommendations();
    } else if ('catalog' in d) {
      dragging = {type:d.detail,id:d.key};
    } else return;
    hideTip();
    event.dataTransfer.setData('text/plain',d.key || 'TFT');
    event.dataTransfer.effectAllowed = 'copyMove';
  });
  document.addEventListener('dragover', event => {
    if (dragging?.type === 'plan') {
      const drop = planDropTarget(event);
      clearPlanDrop();
      if (drop) {
        event.preventDefault();
        drop.row.classList.add(drop.after ? 'plan-drop-after' : 'plan-drop-before');
        event.dataTransfer.dropEffect = 'move';
      }
      return;
    }
    const target = event.target.closest('[data-hex],[data-drop]');
    if (!dragging || !target || !accepts(target)) return;
    event.preventDefault();
    target.classList.add('is-target');
    event.dataTransfer.dropEffect = ['unit','equipment','summon'].includes(dragging.type) ? 'move' : 'copy';
  });
  document.addEventListener('dragleave', event => {
    if (dragging?.type === 'plan') {
      const row = event.target.closest('[data-plan-row]');
      if (row && !row.contains(event.relatedTarget)) clearPlanDrop();
      return;
    }
    const target = event.target.closest('[data-hex],[data-drop]');
    if (target && !target.contains(event.relatedTarget)) target.classList.remove('is-target');
  });
  document.addEventListener('dragend', endDrag);
  document.addEventListener('drop', event => {
    if (dragging?.type === 'plan') {
      const drop = planDropTarget(event);
      const id = dragging.id;
      endDrag();
      if (!drop) return;
      event.preventDefault();
      reorderPlan(plans.find(plan => plan.id === id),plans.find(plan => plan.id === drop.row.dataset.planRow),drop.after);
      return;
    }
    const target = event.target.closest('[data-hex],[data-drop]');
    if (!dragging || !target || !accepts(target)) return;
    event.preventDefault();
    const source = dragging;
    endDrag();
    const index = Number(target.dataset.hex);
    if (target.dataset.drop === 'core') {
      return edit(next => { next.board[source.index].core = true; });
    }
    if (target.dataset.drop === 'augments') return addAugment(source.id);
    if (source.type === 'summon') return moveSummon(source.id,index);
    if (source.type === 'unit') return move(source.index,index);
    if (source.type === 'champions') return place(source.id,index);
    equip(index,source.id,source.type === 'equipment' ? source : null);
  });
  window.addEventListener('hashchange', () => {
    if (!location.hash.startsWith('#BB19.')) return;
    try { openSharedPlan(); }
    catch { toast('공유 링크의 조합을 불러오지 못했습니다.'); }
  });
}

function markRecommendations() {
  if (!guide || !isUnit(selected)) return;
  const row = coach(state.board[selected]);
  document.querySelectorAll('[data-hex]').forEach(tile => {
    const index = Number(tile.dataset.hex);
    const recommended = !state.board[index] && (row === 0 ? index < 7 : index >= 14);
    tile.classList.toggle('suggested',recommended);
  });
}

function endDrag() {
  const wasPlan = dragging?.type === 'plan';
  dragging = null;
  clearPlanDrop();
  $('.plan-dragging')?.classList.remove('plan-dragging');
  if (wasPlan) return;
  document.querySelectorAll('.is-target').forEach(target => target.classList.remove('is-target'));
  renderBoard();
}

function accepts(target) {
  const {type} = dragging;
  if (target.dataset.drop === 'core') return type === 'unit';
  if (target.dataset.drop === 'augments') return type === 'augments';
  const cell = state.board[Number(target.dataset.hex)];
  if (type === 'summon') return !cell || dragging.id === 'spotlight-1';
  if (type === 'unit') return true;
  if (type === 'champions') return !cell;
  return Boolean(cell) && ['items','equipment'].includes(type);
}

async function start() {
  try {
    const response = await fetch('./data.json');
    if (!response.ok) throw Error('Data load failed');
    data = await response.json();
  } catch {
    $('#catalog').innerHTML = '<p class="no-results">게임 데이터를 불러오지 못했습니다. 페이지를 새로고침해 주세요.</p>';
    $('#build-guide').textContent = '게임 데이터를 불러오지 못했습니다. 페이지를 새로고침해 주세요.';
    return;
  }
  await loadMetaData();
  if (!await loadAccount()) loadPlans(deviceBuilds());
  restoreCraftState();
  refreshAccountButton();
  if (location.hash.startsWith('#BB19.')) {
    try { openSharedPlan(false); activeView = 'board'; }
    catch { toast('공유 링크의 조합을 불러오지 못했습니다.'); }
  }
  initEvents();
  render();
  setView(activeView);
  if (cloudAccount?.provider !== 'google') {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) prepareGoogleSignIn(); });
    prepareGoogleSignIn();
  }
}

start();
