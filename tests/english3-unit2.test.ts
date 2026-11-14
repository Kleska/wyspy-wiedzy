import { describe, expect, it } from 'vitest';
import { chapterExamFor } from '../src/content/chapterExams';
import { ENGLISH3_UNIT2_TOPICS } from '../src/content/english3Unit2';
import { normalizeAnswer, parseDsl } from '../src/dsl';
import type { Exercise, ParsedTopic } from '../src/types';

const topics: ParsedTopic[] = ENGLISH3_UNIT2_TOPICS.map((t) => ({ ...t, ...parseDsl(t.dsl), builtin: true }));
const required = [
  'leopard', 'fur', 'crocodile', 'teeth', 'snake', 'scales', 'raccoon', 'tail', 'peacock', 'feathers',
  'reptiles', 'mammals', 'blood', 'lay eggs', 'produce milk',
];
const written = (ex: Exercise) => ex.type === 'fill' || ex.type === 'dictation' ? ex.parts.flatMap((p) => typeof p === 'string' ? [] : p) : [];
const answers = (ex: Exercise) => ex.type === 'match' ? ex.pairs.map(([en]) => en) :
  ex.type === 'choice' ? [ex.options[ex.correct]] : written(ex);

describe('Unit 2 — zakres sprawdzianu w klasie 3', () => {
  it('każde słowo ze stron 18, 19 i 22 ćwiczy osobno przez wybór, wpisywanie i dyktando', () => {
    const tasks = topics.flatMap((t) => t.exercises);
    for (const word of required) {
      for (const type of ['choice', 'fill', 'dictation']) {
        expect(tasks.some((ex) => ex.type === type && answers(ex).includes(word)), `${word}: ${type}`).toBe(true);
      }
    }
  });

  it('oba sprawdziany obejmują cały zakres nauczycielki, także samodzielne pisanie', () => {
    const exam = chapterExamFor('ang', topics)!;
    expect(exam.variants.map((v) => v.id)).toEqual(['A', 'B']);
    const lookup = new Map(topics.flatMap((t) => t.exercises.map((ex) => [ex.id, ex] as const)));
    for (const variant of exam.variants) {
      expect(variant.items).toHaveLength(24);
      const exercises = variant.items.map((item) => lookup.get(item.exerciseId)!);
      for (const word of required) expect(exercises.flatMap(answers).filter((answer) => answer === word), word).toHaveLength(1);
      expect(exercises.flatMap(written).filter((w) => required.includes(w))).toHaveLength(variant.id === 'A' ? 6 : 9);
      const grammar = exercises.filter((ex) => ex.type !== 'match').flatMap(answers).map(normalizeAnswer);
      for (const target of ['has got', "hasn't got", 'it is', "it isn't", 'has it got', 'yes, it has', "no, it hasn't"]) {
        expect(grammar.some((answer) => answer.includes(target)), `${variant.id}: ${target}`).toBe(true);
      }
    }
    expect(new Set(exam.variants.flatMap((v) => v.items.map((i) => i.exerciseId))).size).toBe(48);
  });
});
