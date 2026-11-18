import { describe, expect, it } from 'vitest';
import { ENGLISH5_UNIT1, ENGLISH5_UNIT1_TOPICS } from '../src/content/english5Unit1';
import { BUILTIN_TOPICS } from '../src/content/seed';
import { parseDsl, parseLesson, parseWords } from '../src/dsl';

describe('Angielski klasy 5 — Unit 1', () => {
  it('udostępnia wszystkie tematy piątej klasie z nauką, ćwiczeniami i słownikiem', () => {
    const published = BUILTIN_TOPICS.filter((t) => t.subject === 'ang' && t.grades?.includes(5) && t.unit === ENGLISH5_UNIT1);
    expect(published.map((t) => t.id)).toEqual(ENGLISH5_UNIT1_TOPICS.map((t) => t.id));
    expect(published).toHaveLength(14);
    for (const t of published) {
      const parsed = parseDsl(t.dsl);
      expect(parsed.errors, t.title).toEqual([]);
      expect(parsed.exercises.length, t.title).toBeGreaterThanOrEqual(10);
      expect(parsed.exercises.every((e) => e.explain), t.title).toBe(true);
      expect(parseLesson(t.lesson)?.errors, t.title).toEqual([]);
      expect(t.guide, t.title).toBeTruthy();
      expect(parseWords(t.words).length, t.title).toBeGreaterThan(70);
    }
    const dictionary = parseWords(published[0].words).map(([w]) => w.toLowerCase());
    for (const word of ['geography', 'pencil case', 'library', 'get up', 'do karate', 'play the guitar', 'wednesday', 'on friday morning']) {
      expect(dictionary).toContain(word);
    }
  });

  it('zawiera zadania na wszystkie formy Present Simple, częstotliwość i czytanie', () => {
    const ids = ENGLISH5_UNIT1_TOPICS.map((t) => t.id);
    for (const id of ['twierdzenia', 'przeczenia', 'pytania', 'czestotliwosc', 'do-play', 'czas-at-in-on', 'czytanie']) {
      expect(ids).toContain(`b-a5-u1-${id}`);
    }
    const reading = ENGLISH5_UNIT1_TOPICS.find((t) => t.id.endsWith('-czytanie'))!;
    expect(parseDsl(reading.dsl).exercises.filter((e) => e.passage)).toHaveLength(8);
  });
});
