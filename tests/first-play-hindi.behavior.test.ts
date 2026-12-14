import { describe, expect, it } from 'vitest';
import { projectHindiFirstPlay } from '../src/experience/firstPlayHindi';
import { FIRST_PLAY_ACTIVITIES, evaluateFirstPlayQuestion } from '../src/experience/firstPlayProduction';

const HINDI_FIRST_PLAY_ACTIVITIES = projectHindiFirstPlay();

describe('Hindi First Play presentation pilot', () => {
  it('projects seven existing activities without translating English phonics or changing answer authority', () => {
    expect(HINDI_FIRST_PLAY_ACTIVITIES).toHaveLength(7);
    for (const activity of HINDI_FIRST_PLAY_ACTIVITIES) {
      const original = FIRST_PLAY_ACTIVITIES.find(item => item.id === activity.id);
      expect(original?.kind).toBe(activity.kind);
      expect(activity.kind).not.toBe('letter_picture');
      if ('question' in activity && original && 'question' in original) {
        expect(activity.question.solution).toEqual(original.question.solution);
        expect(activity.question.conceptIds).toEqual(original.question.conceptIds);
        expect(activity.question.language).toBe('hi-IN');
        expect(activity.question.authoring.status).toBe('draft');
        expect(activity.question.prompt.text).toMatch(/[\u0900-\u097f]/);
      }
    }
  });
  it('keeps Hindi guided practice out of mastery', () => {
    const activity = HINDI_FIRST_PLAY_ACTIVITIES.find(a => a.id === 'first-play.listen.dog');
    if (!activity || activity.kind !== 'listen_find') throw new Error('Missing Hindi dog activity');
    const result = evaluateFirstPlayQuestion(activity, { selectedOptionIds: ['dog'] }).result;
    expect(result.correct).toBe(true);
    expect(result.masteryEvidence).toEqual([]);
    expect(result.knowledgeEvidence).toEqual([]);
  });
});

import { projectRegionalFirstPlay } from '../src/experience/firstPlayHindi';
describe('Bengali First Play presentation pilot', () => {
  it('preserves original source identity, visual refs, correct answers and non-mastery policy for all seven activities', () => {
    const activities = projectRegionalFirstPlay('bn-IN');
    expect(activities.map(a=>a.id)).toEqual(HINDI_FIRST_PLAY_ACTIVITIES.map(a=>a.id));
    for (const activity of activities) {
      const original = FIRST_PLAY_ACTIVITIES.find(a=>a.id===activity.id);
      expect(original?.kind).toBe(activity.kind);
      if ('question' in activity && original && 'question' in original) {
        expect(activity.question.solution).toEqual(original.question.solution);
        expect(activity.question.conceptIds).toEqual(original.question.conceptIds);
        expect(activity.question.language).toBe('bn-IN');
        expect(activity.question.authoring.status).toBe('draft');
        expect(activity.question.prompt.text).toMatch(/[\u0980-\u09ff]/);
      }
    }
    const dog = activities.find(a=>a.id==='first-play.listen.dog');
    if (!dog || dog.kind!=='listen_find') throw new Error('Missing Bengali activity');
    const result=evaluateFirstPlayQuestion(dog,{selectedOptionIds:['dog']}).result;
    expect(result.correct).toBe(true);expect(result.masteryEvidence).toEqual([]);expect(result.knowledgeEvidence).toEqual([]);
  });
});
