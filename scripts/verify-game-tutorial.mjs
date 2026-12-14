import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const id = 'animals.homes.match.story-pair.generated.001';
const recipe = read('content/recipes/animal-home-story-activities.json').find(row => row.id === id);
assert.ok(recipe, 'tutorial recipe is missing');
assert.equal(recipe.sourceRef, 'knowledge.animals.homes.001');
assert.equal(recipe.engine, 'drag_to_target@1');
assert.deepEqual(recipe.entryIds, ['dog-kennel', 'rabbit-burrow']);
const question = read('content/questions/__generated-from-knowledge.json').find(row => row.id === id);
assert.ok(question, 'compile knowledge first: node scripts/compile-knowledge.mjs');
assert.equal(question.interaction.type, 'drag_to_target');
assert.deepEqual(question.solution.assignments, {
  'dog-kennel:subject': 'dog-kennel:object',
  'rabbit-burrow:subject': 'rabbit-burrow:object'
});
assert.ok(read('content/packs/free-animals.json').questionRefs.includes(id));
console.log('PASS: tutorial recipe, compiled answers and free pack reference agree.');
