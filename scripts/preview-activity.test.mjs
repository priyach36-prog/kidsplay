import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { previewRecipe, selectRecipe } from './preview-activity.mjs';

const recipes = JSON.parse(readFileSync(new URL('../content/recipes/animal-home-story-activities.json', import.meta.url), 'utf8'));
const recipe = selectRecipe(recipes, 'animals.homes.match.story-pair.generated.001');

test('preview uses canonical formatter, preserves answer IDs and has no admission status', () => {
  const result = previewRecipe(recipe);
  assert.equal(result.previewOnly, true);
  assert.ok(result.usableEngines.includes('drag_to_target@1'));
  const question = result.output.questions[0];
  assert.equal(question.id, recipe.id);
  assert.deepEqual(question.solution.assignments, {
    'dog-kennel:subject': 'dog-kennel:object',
    'rabbit-burrow:subject': 'rabbit-burrow:object'
  });
  assert.deepEqual(question.knowledgeRefs, ['kr.animals.dog.home.kennel', 'kr.animals.rabbit.home.burrow']);
});
test('invalid authoring inputs fail without producing preview', () => {
  assert.throws(() => previewRecipe({...recipe, sourceRef:'not.a.source'}), /canonical source/);
  assert.throws(() => previewRecipe({...recipe, engine:'not_an_engine@1'}), /compatible/);
  assert.throws(() => previewRecipe({...recipe, entryIds:['unknown']}), /cannot resolve/);
  assert.throws(() => previewRecipe({...recipe, forEachEntry:true}), /one concrete recipe/);
  assert.throws(() => selectRecipe([recipe,recipe],recipe.id), /exactly one/);
  assert.throws(() => previewRecipe(null), /requires/);
});
