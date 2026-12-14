import { describe, expect, it } from 'vitest';
import bank from '../content/questions/open-learning-studios.json';
import { evaluate } from '../src/evaluation/evaluate';
import { getTopicStudioActivityRefs, loadLearningStudioQuestion } from '../src/experience/learningStudios';
const cases = [
  {
    "activityId": "studio.fractions.pattern-garden",
    "section": "fractions.make-and-share",
    "topic": "learn.fractions",
    "questionId": "fractions.studio.pattern-garden.001"
  },
  {
    "activityId": "studio.collections.picnic-share",
    "section": "fractions.share-with-friends",
    "topic": "learn.fractions",
    "questionId": "fractions.studio.picnic-share.001"
  },
  {
    "activityId": "studio.earth.water-droplets",
    "section": "earth.water-changes",
    "topic": "learn.earth",
    "questionId": "science.studio.water-droplets.001"
  },
  {
    "activityId": "studio.habits.handwashing",
    "section": "habits.daily",
    "topic": "learn.healthy-safe",
    "questionId": "life.studio.handwashing.001"
  }
];
describe('open learning studio practice admission', () => {
  it.each(cases)('resolves and evaluates $activityId through the existing catalogue', async ({activityId, section, topic, questionId}) => {
    expect(getTopicStudioActivityRefs(topic,section,'d2_early_primary')).toContain(activityId);
    expect(getTopicStudioActivityRefs(topic,section,'d1_preschool')).not.toContain(activityId);
    const question = await loadLearningStudioQuestion(activityId);
    expect(question.id).toBe(questionId);
    expect(question.solution).toEqual(bank.find(q => q.id === questionId)?.solution);
    expect(question.authoring.status).toBe('draft');
    expect(question.evidencePolicy).toBe('practice_only');
    let good: unknown, bad: unknown;
    if (question.interaction.type === 'equal_parts') {
      good = { assignments:['green','yellow','blue','green','green','blue','yellow','green'] };
      bad = { assignments:Array(8).fill('green') };
    } else if (question.interaction.type === 'collection_count') {
      const ids = question.interaction.items.map(i=>i.id);
      const targets = question.interaction.targets.map(t=>t.id);
      good = { assignments:Object.fromEntries(ids.map((id,i)=>[id,targets[i%targets.length]])) };
      bad = { assignments:Object.fromEntries(ids.map(id=>[id,targets[0]])) };
    } else if (question.interaction.type === 'sequence_order') {
      if (question.solution.type !== 'ordered_items') throw new Error('Expected ordered_items');
      const ids = question.solution.orderedItemIds;
      good = {orderedItemIds:ids};
      bad = {orderedItemIds:[...ids].reverse()};
    } else throw new Error('Unexpected studio mechanic');
    const result = evaluate(question,good);
    expect(result.correct).toBe(true);
    expect(result.masteryEvidence).toEqual([]);
    expect(result.knowledgeEvidence).toEqual([]);
    expect(evaluate(question,bad).correct).toBe(false);
  });
});
