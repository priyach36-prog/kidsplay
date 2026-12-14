// Metadata-only complement to a dedicated secret scanner. Never print matched paths or values.
import { execFileSync } from 'node:child_process';
const raw = execFileSync('git', ['log', '--all', '--format=', '--name-only', '-z'], {
  encoding: 'utf8', maxBuffer: 128 * 1024 * 1024
});
const paths = [...new Set(raw.split('\0').map(p => p.trim()).filter(Boolean))];
const rules = {
  credentialLike: /(^|\/)(\.env(\..*)?|[^/]*\.(pem|key|p12|pfx|jks|keystore)|key\.properties)$/i,
  personalDataReview: /(^|\/)([^/]*(child[-_ ]?data|private[-_ ]?data|student[-_ ]?records|contact[-_ ]?list|backup)[^/]*|[^/]*\.(sqlite3?|db|csv|xlsx))$/i,
  sourceBinaryReview: /\.(pdf|docx?|zip|apk|aab|mp[34]|wav|jpe?g|png)$/i
};
console.log(JSON.stringify({
  refs: Number(execFileSync('git', ['for-each-ref', '--format=%(refname)'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean).length),
  uniqueHistoricalPaths: paths.length,
  reviewCounts: Object.fromEntries(Object.entries(rules).map(([k, v]) => [k, paths.filter(p => v.test(p)).length])),
  limitation: 'Filename triage only. A zero count does not certify history or child privacy.'
}, null, 2));
