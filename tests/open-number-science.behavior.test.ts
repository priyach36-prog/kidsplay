import { describe, expect, it } from 'vitest';
import bank from '../content/questions/open-number-science.json';
import { getCatalogEntries, getFreePackQuestions, getFreeExploreQuestionsForPack } from '../src/content';
import { evaluate } from '../src/evaluation/evaluate';
import type { Question } from '../src/contracts/question';

describe('original number and prediction packs', () => {
  it.each(['free.number-discovery.1','free.science-predictions.1'])('discovers and launches %s with canonical question IDs', id => {
    const entry = getCatalogEntries().find(e=>e.id===id);
    expect(entry?.access.type).toBe('free');
    expect(entry?.status).toBe('prototype');
    const questions = getFreePackQuestions(id);
    expect(questions.length).toBeGreaterThanOrEqual(4);
    expect(getFreeExploreQuestionsForPack(id,{count:4})).toHaveLength(4);
    expect(questions.every(q=>q.evidencePolicy==='practice_only' && q.authoring.status==='draft')).toBe(true);
  });
  it.each(bank)('evaluates $id without awarding mastery or knowledge evidence', raw => {
    const q = raw as Question;
    if(q.interaction.type!=='single_choice' || q.solution.type!=='exact_option') throw new Error('Expected choice');
    const answer=q.solution.correctOptionIds[0];
    const wrong=q.interaction.options.find(o=>o.id!==answer)!.id;
    const result=evaluate(q,{selectedOptionIds:[answer]});
    expect(result.correct).toBe(true);
    expect(result.masteryEvidence).toEqual([]);
    expect(result.knowledgeEvidence).toEqual([]);
    expect(evaluate(q,{selectedOptionIds:[wrong]}).correct).toBe(false);
  });
});
