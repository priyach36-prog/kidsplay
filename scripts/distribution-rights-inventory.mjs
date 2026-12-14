import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
const root = resolve(process.argv[2] ?? 'dist');
const read = p => JSON.parse(readFileSync(new URL('../'+p, import.meta.url),'utf8'));
const hash = (p, algorithm='sha256') => createHash(algorithm).update(readFileSync(p)).digest('hex');
const registry = read('content/assets/registry.json');
const art = new Map(registry.assets.map(a=>[a.localPath.replace(/^public\//,''),a]));
const audio = new Map(['content/audio/kidsplay-v1-candidate-manifest.json','content/audio/phonics-v1-review-candidates.json'].flatMap(p=>read(p).entries.map(a=>[a.bundledSrc.replace(/^\//,''),{...a,manifest:p}])));
const walk = dir => readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(resolve(dir,e.name)):e.isFile()?[resolve(dir,e.name)]:[]);
const rows=walk(root).map(p=>{
  const path=relative(root,p).split(sep).join('/');
  const sha256=hash(p), bytes=statSync(p).size;
  const a=art.get(path), clip=audio.get(path);
  if(a){
    const b=readFileSync(p);const gitBlob=createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
    return {path,bytes,sha256,status:gitBlob===a.sourceBlobSha?'registered-art-hash-matched':'registered-art-hash-mismatch',source:a.sourcePathOrName,licence:a.license};
  }
  if(clip)return {path,bytes,sha256,status:clip.sha256===sha256?'audio-manifest-hash-matched-rights-pending':'audio-hash-mismatch',source:clip.manifest};
  if(/\.(pdf|epub|docx|key|jks|keystore|pem)$/i.test(path))return {path,bytes,sha256,status:'restricted-file-review'};
  if(/\.(ogg|mp3|wav|svg|png|webp|jpg|jpeg|gif)$/i.test(path))return {path,bytes,sha256,status:'media-provenance-review'};
  if(/\.(js|json|css|html|webmanifest)$/i.test(path))return {path,bytes,sha256,status:'compiled-content-or-code-review'};
  return {path,bytes,sha256,status:'notice-or-other-review'};
});
const counts=rows.reduce((a,r)=>(a[r.status]=(a[r.status]??0)+1,a),{});
console.log(JSON.stringify({scope:'actual distribution files, hashes and candidate provenance; not rights clearance',total:rows.length,counts,missingRegisteredArt:[...art.keys()].filter(p=>!rows.some(r=>r.path===p)),missingManifestAudio:[...audio.keys()].filter(p=>!rows.some(r=>r.path===p)),files:rows},null,2));
if(rows.some(r=>r.status.endsWith('mismatch')||r.status==='restricted-file-review'))process.exitCode=1;
