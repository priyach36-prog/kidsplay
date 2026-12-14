import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const entries=['content/audio/kidsplay-v1-candidate-manifest.json','content/audio/phonics-v1-review-candidates.json'].flatMap(p=>read(p).entries);
const seen=new Set();
for(const e of entries){
 assert.match(e.bundledSrc,/^\/audio\/[a-z0-9/.-]+\.ogg$/i);
 assert.ok(!e.bundledSrc.includes('..'));
 assert.ok(!seen.has(e.bundledSrc));seen.add(e.bundledSrc);
 const b=readFileSync(new URL('../public'+e.bundledSrc,import.meta.url));
 assert.equal(b.length,e.bytes,e.bundledSrc+' bytes');
 assert.equal(createHash('sha256').update(b).digest('hex'),e.sha256,e.bundledSrc+' hash');
 let pos=0,pages=0,ended=false;
 while(pos<b.length){
  assert.ok(pos+27<=b.length,e.bundledSrc+' truncated header');
  assert.equal(b.toString('ascii',pos,pos+4),'OggS',e.bundledSrc+' invalid page');
  const n=b[pos+26], table=pos+27+n;
  assert.ok(table<=b.length);
  let end=table;for(let i=0;i<n;i++)end+=b[pos+27+i];
  assert.ok(end<=b.length,e.bundledSrc+' truncated payload');
  if(!pages)assert.equal(b.toString('ascii',table,table+8),'OpusHead');
  let crc=0;
  for(let i=pos;i<end;i++){crc=(crc^((i>=pos+22&&i<pos+26?0:b[i])<<24))>>>0;for(let j=0;j<8;j++)crc=((crc<<1)^((crc&0x80000000)?0x04c11db7:0))>>>0;}
  assert.equal(crc,b.readUInt32LE(pos+22),e.bundledSrc+' CRC');
  ended=(b[pos+5]&4)!==0;pos=end;pages++;
 }
 assert.ok(ended&&pages>0,e.bundledSrc+' missing end');
}
const walk=(dir,prefix)=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(new URL(e.name+'/',dir),prefix+e.name+'/'):[prefix+e.name]);
assert.deepEqual(walk(new URL('../public/audio/',import.meta.url),'/audio/').filter(p=>p.endsWith('.ogg')).sort(),[...seen].sort());
console.log('PASS: '+seen.size+' audio files, exact hashes and valid Ogg pages. No human or rights approval implied.');
