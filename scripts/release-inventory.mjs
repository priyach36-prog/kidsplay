import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const paths = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const json = path => JSON.parse(readFileSync(path, 'utf8'));
const engine = json('content/engines/manifest.json');
const assets = json('content/assets/registry.json');
const lexicon = json('content/lexicon/sources.json');
const count = prefix => paths.filter(p => p.startsWith(prefix)).length;
const packs = paths.filter(p => /^content\/packs\/[^/]+\.json$/.test(p)).map(p => {
  const pack = json(p);
  return { id: pack.id, title: pack.title, access: pack.access?.type ?? 'unspecified', questionRefs: pack.questionRefs?.length ?? 0 };
});
const report = {
  revision: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  trackedFiles: paths.length,
  engines: engine.engines.map(e => ({ key: e.key, category: e.category, runtime: e.runtime })),
  packs,
  sourceFiles: { knowledge: count('content/knowledge/'), learnables: count('content/learnables/'), recipes: count('content/recipes/'), questions: count('content/questions/') },
  rightsInventory: {
    registeredArtwork: assets.assets.reduce((acc, a) => (acc[a.license] = (acc[a.license] ?? 0) + 1, acc), {}),
    lexiconSources: lexicon.sources.map(s => ({ id: s.id, licence: s.license, adoption: s.adoption })),
    publicAudioFiles: paths.filter(p => p.startsWith('public/audio/')).length,
    curriculumSourceManifests: count('content/source-manifests/'),
    rightsClearance: 'not certified; per-file review required'
  }
};
console.log(JSON.stringify(report, null, 2));
