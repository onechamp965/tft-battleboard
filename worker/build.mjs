import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/',import.meta.url);
const mime = {html:'text/html; charset=utf-8', js:'text/javascript; charset=utf-8', css:'text/css; charset=utf-8', json:'application/json; charset=utf-8', png:'image/png'};
const files = ['index.html','privacy.html','app.js','style.css','data.json','meta.json',...(await readdir(new URL('assets/summons/',dist))).map(name => `assets/summons/${name}`)];
const assets = Object.fromEntries(await Promise.all(files.map(async name => [
  '/'+name,
  {type:mime[name.split('.').at(-1)],base64:(await readFile(new URL(name,dist))).toString('base64')},
])));
const google = await readFile(new URL('./google.js',import.meta.url),'utf8');
const account = await readFile(new URL('./account.js',import.meta.url),'utf8');
const worker = await readFile(new URL('./index.js',import.meta.url),'utf8');
await mkdir(new URL('server/',dist),{recursive:true});
await writeFile(new URL('server/index.js',dist),`const siteAssets = ${JSON.stringify(assets)};\n${google}\n${account}\n${worker}`);
