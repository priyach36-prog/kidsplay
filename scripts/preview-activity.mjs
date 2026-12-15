import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { formatDataForEngine, getUsableEngines } from './formatters/registry.mjs';

const knowledgeDir = new URL('../content/knowledge/', import.meta.url);
const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const asRows = value => Array.isArray(value) ? value : [value];

export function previewRecipe(recipe) {
  if (!recipe || typeof recipe !== 'object' || Array.isArray(recipe) ||
      !['id', 'sourceRef', 'engine'].every(key => typeof recipe[key] === 'string' && recipe[key].trim())) {
    throw new Error('A recipe requires id, sourceRef and engine.');
  }
  if (recipe.forEachEntry) throw new Error('Preview one concrete recipe at a time; expand forEachEntry before previewing.');
  const sources = readdirSync(knowledgeDir).filter(name => name.endsWith('.json')).sort()
    .flatMap(name => asRows(readJson(new URL(name, knowledgeDir))))
    .filter(row => row.id === recipe.sourceRef);
  if (sources.length !== 1) throw new Error('Expected exactly one canonical source: ' + recipe.sourceRef);
  const source = sources[0];
  const output = formatDataForEngine(source, recipe.engine, recipe);
  return {
    previewOnly: true,
    warning: 'Authoring inspection only; not playable, reviewed or admitted to the catalogue. Run the full compiler and validators before proposing integration.',
    sourceRef: source.id,
    usableEngines: getUsableEngines(source),
    recipe,
    output
  };
}

export function selectRecipe(value, id) {
  const rows = asRows(value);
  if (!id && rows.length === 1) return rows[0];
  const matches = rows.filter(row => row?.id === id);
  if (matches.length !== 1) throw new Error('Select exactly one recipe ID from the supplied JSON file.');
  return matches[0];
}

function main(args) {
  if (args.length < 1 || args.length > 2 || args[0] === '--help') {
    console.error('Usage: node scripts/preview-activity.mjs <recipe.json> [recipe-id]');
    return args[0] === '--help' ? 0 : 1;
  }
  const recipe = selectRecipe(readJson(resolve(args[0])), args[1]);
  console.log(JSON.stringify(previewRecipe(recipe), null, 2));
  return 0;
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
