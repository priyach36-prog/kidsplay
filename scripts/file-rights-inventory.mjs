import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const paths = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const registry = JSON.parse(readFileSync('content/assets/registry.json','utf8'));
const byAsset = new Map(registry.assets.map(asset => [asset.localPath, asset]));
const rows = paths.filter(path => /^(content|public|qa)\//.test(path)).map(path => {
  const asset = byAsset.get(path);
  if (asset) return { path, status: 'registered-third-party', licence: asset.license, provenance: asset.sourceUrl, revision: asset.sourceRevision, review: 'verify notice and exact asset' };
  if (path === 'public/assets/open/fluent/LICENSE-MIT.txt') return { path, status: 'upstream-notice', licence: 'MIT', review: 'retain' };
  if (path.startsWith('content/lexicon/open/')) return { path, status: 'source-derived-review', provenance: 'content/lexicon/open/README.md; content/lexicon/sources.json', review: 'confirm file-specific CC BY / CC BY-SA boundaries' };
  if (/^content\/(curriculum-modules|curriculum-runtime|source-manifests|source-policies|alignment[^/]*|assessment-blueprints)\//.test(path)) return { path, status: 'curriculum-or-assessment-review', review: 'independent expression, rights and exact source-specific permission' };
  return { path, status: 'unresolved', review: 'confirm ownership, provenance, licence and privacy before public distribution' };
});
console.log(JSON.stringify({ revision: execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(), scope: 'tracked content/public/qa paths; not a rights grant or legal clearance', counts: rows.reduce((a,row)=>(a[row.status]=(a[row.status]??0)+1,a),{}), files: rows },null,2));
