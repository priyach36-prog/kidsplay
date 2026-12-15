import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, copyFile, stat } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { deflateSync } from 'node:zlib';

const root = resolve('dist');
const source = resolve('web');
const write = (name, data) => writeFile(join(root, name), data);
const index = await readFile(join(root, 'index.html'), 'utf8');
if (!index.includes('</head>') || index.includes('manifest.webmanifest')) throw new Error('Expected fresh Vite distribution; run npm run build first.');
for (const name of ['install.js', 'parents.html', 'contribute.html', 'adult.css', '_headers']) await copyFile(join(source, name), join(root, name));

// Original geometric open-book icon. Deterministic PNG encoding, no external assets or package.
function chunk(type, bytes) {
  const data = Buffer.concat([Buffer.from(type), bytes]);
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  const header = Buffer.alloc(4), footer = Buffer.alloc(4);
  header.writeUInt32BE(bytes.length); footer.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
  return Buffer.concat([header, data, footer]);
}
function bookIcon(size) {
  const raw = Buffer.alloc(size * (1 + 3 * size));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    const page = u > .22 && u < .78 && Math.abs(u - .5) > .012 && v > .30 + Math.abs(u - .5)*.20 && v < .68 + Math.abs(u - .5)*.12;
    const line = page && v > .43 && v < .59 && Math.floor(v * 25) % 3 === 0;
    const rgb = line ? [207,166,85] : page ? [255,248,231] : [27,108,87];
    raw.set(rgb, y * (1 + 3 * size) + 1 + x * 3);
  }
  const h = Buffer.alloc(13); h.writeUInt32BE(size); h.writeUInt32BE(size,4); h[8]=8; h[9]=2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR',h), chunk('IDAT',deflateSync(raw)), chunk('IEND',Buffer.alloc(0))]);
}
for (const size of [192,512]) await write('icon-'+size+'.png', bookIcon(size));
await write('manifest.webmanifest', JSON.stringify({
  id:'./', name:'KidsPlay — Learn through play', short_name:'KidsPlay',
  description:'Games, stories and discovery for children.', start_url:'./', scope:'./', display:'standalone',
  background_color:'#fff8e7',theme_color:'#fff8e7',lang:'en',
  icons:[192,512].map(n=>({src:'./icon-'+n+'.png',sizes:n+'x'+n,type:'image/png',purpose:'any maskable'})),
  shortcuts:[{name:'Parents and teachers',url:'./parents.html'}]
},null,2));
await write('index.html', index.replace('<title>Kidsplay</title>', '<title>KidsPlay — Learn through play</title>').replace('</head>', '  <meta name="description" content="Play, explore and learn through games, stories and discovery.">\n  <link rel="manifest" href="./manifest.webmanifest">\n  <link rel="apple-touch-icon" href="./icon-192.png">\n  <script type="module" src="./install.js"></script>\n</head>'));

// Render the maintained privacy notice as literal text, not executable markdown/HTML.
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const privacy = await readFile('docs/PRIVACY.md','utf8');
const sections = privacy.trim().split(/\n\s*\n/).map(block => {
  if (block.startsWith('## ')) return '<h2>'+escape(block.slice(3))+'</h2>';
  if (block.startsWith('# ')) return '<h1>'+escape(block.slice(2))+'</h1>';
  return '<p>'+escape(block)+'</p>';
}).join('\n');
await write('privacy.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Privacy | KidsPlay</title><link rel="stylesheet" href="./adult.css"></head><body><main><a href="./parents.html">Parents and teachers</a>'+sections+'<p><a href="https://github.com/sahnishant/kidsplay/blob/main/SECURITY.md">Adult safety contact instructions</a></p></main></body></html>');

async function walk(dir) {
  const paths = [];
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const path = join(dir,entry.name);
    if (entry.isDirectory()) paths.push(...await walk(path));
    else if (entry.isFile()) paths.push(path);
    else throw new Error('Unexpected non-file in web distribution');
  }
  return paths;
}
const files = (await walk(root)).map(path=>relative(root,path).replaceAll('\\','/')).filter(path=>path!=='_headers').sort();
const hash = createHash('sha256');
let bytes=0;
const entries=[];
for (const file of files) {
  const path=join(root,file);
  const data=await readFile(path);
  bytes+=(await stat(path)).size;
  hash.update(file+'\0').update(data).update('\0');
  entries.push({path:file.split('/').map(encodeURIComponent).join('/'),integrity:'sha256-'+createHash('sha256').update(data).digest('base64')});
}
const worker=await readFile(join(source,'service-worker.js'),'utf8');
hash.update(worker);
if (bytes>12*1024*1024 || files.length>1500) throw new Error('Offline download exceeds 12 MiB / 1500 files; review the public payload before release.');
const version=hash.digest('hex');
await write('service-worker.js','const VERSION = '+JSON.stringify(version)+';\nconst FILES = '+JSON.stringify(entries)+';\n'+worker);
console.log('Web distribution:',version,files.length+' static files',bytes+' bytes (uncompressed offline cache)');
