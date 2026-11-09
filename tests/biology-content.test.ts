import { describe, expect, it } from 'vitest';
import { BIOLOGY_CHAPTER1, BIOLOGY_GRADE5 } from '../src/content/biology5';
import { chapterExamFor } from '../src/content/chapterExams';
import { BUILTIN_TOPICS, subjectOf } from '../src/content/seed';
import { parseDsl, parseLesson } from '../src/dsl';
import type { ParsedTopic } from '../src/types';

const topics: ParsedTopic[] = BUILTIN_TOPICS
  .filter((t) => t.subject === 'bio')
  .map((t) => ({ ...t, builtin: true, ...parseDsl(t.dsl) }));

describe('Poznajemy biologię', () => {
  it('udostępnia cztery poprawnie zapisane tematy tylko klasie piątej', () => {
    expect(subjectOf('bio').name).toBe('Biologia');
    expect(topics.map((t) => t.id)).toEqual(BIOLOGY_GRADE5.map((t) => t.id));
    expect(topics).toHaveLength(4);
    const exerciseIds = new Set<string>();
    for (const topic of topics) {
      expect(topic.unit).toBe(BIOLOGY_CHAPTER1);
      expect(topic.grades).toEqual([5]);
      expect(topic.guide).toBeTruthy();
      expect(topic.errors, topic.title).toEqual([]);
      expect(topic.exercises).toHaveLength(24);
      const lesson = parseLesson(topic.lesson)!;
      expect(lesson.errors, topic.title).toEqual([]);
      expect(lesson.checks).toHaveLength(3);
      for (const exercise of [...topic.exercises, ...lesson.checks]) {
        expect(exercise.explain, exercise.prompt).toBeTruthy();
        expect(exerciseIds.has(exercise.id), exercise.prompt).toBe(false);
        exerciseIds.add(exercise.id);
      }
    }
  });

  it('dzieli A i B na dwa rozłączne zestawy i respektuje wyłączone zadania', () => {
    const exam = chapterExamFor('bio', topics)!;
    expect(exam.variants.map((v) => v.id)).toEqual(['A', 'B']);
    for (const variant of exam.variants) {
      expect(variant.items).toHaveLength(16);
      for (const topic of topics) {
        expect(variant.items.filter((item) => item.topicId === topic.id)).toHaveLength(4);
      }
    }
    expect(new Set(exam.variants.flatMap((v) => v.items.map((item) => item.exerciseId))).size).toBe(32);
    const removed = exam.variants[1].items[0].exerciseId;
    const filtered = topics.map((t) => ({ ...t, exercises: t.exercises.filter((ex) => ex.id !== removed) }));
    expect(chapterExamFor('bio', filtered)?.variants.map((v) => v.id)).toEqual(['A']);
    expect(chapterExamFor('bio', topics.slice(1))).toBeUndefined();
  });
});
