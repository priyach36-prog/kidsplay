import { describe, expect, it } from 'vitest';
import candidates from '../docs/learning-candidates/practice-studios.json';
import { asStudioPracticeQuestion } from '../src/experience/learningStudios';
import type { Question } from '../src/contracts/question';
describe('open learning studio editorial candidates', () => {
  it.each(candidates)('validates $id through existing studio contracts without publishing it', (raw) => {
    const question = raw as unknown as Question;
    const family = question.interaction.type === 'equal_parts' ? 'fraction_studio' : 'collection_studio';
    const projected = asStudioPracticeQuestion(question, { activityId: 'studio.candidate.' + raw.id, family, childTitle: raw.id, source: { kind: 'question_bank', questionId: raw.id } });
    expect(projected.evidencePolicy).toBe('practice_only');
    expect(projected.solution).toEqual(question.solution);
    expect(projected.authoring.status).toBe('draft');
  });
});
