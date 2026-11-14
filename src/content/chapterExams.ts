import { parseDsl } from '../dsl';
import type { ParsedTopic, Topic } from '../types';
import { BIOLOGY_GRADE5 } from './biology5';
import { ENGLISH3_UNIT2_TOPICS } from './english3Unit2';
import { historyChapter1ExamItems } from './history5Exam';
import { MATH_NATURAL5 } from './naturalNumbers5';
import { HISTORY_GREECE5 } from './historyGreece5';

const PER_TOPIC = 4;

function makeVariants(topics: Topic[]) {
  return (['A', 'B'] as const).map((id, index) => ({
    id,
    label: `Wariant ${id}`,
    items: topics.flatMap((t) => parseDsl(t.dsl).exercises
      .slice(-PER_TOPIC * (2 - index), index === 0 ? -PER_TOPIC : undefined)
      .map((ex) => ({ topicId: t.id, exerciseId: ex.id }))),
  }));
}

export const NATURAL_NUMBERS_EXAMS = makeVariants(MATH_NATURAL5);
export const HISTORY_GREECE_EXAMS = makeVariants(HISTORY_GREECE5);
const BIOLOGY_EXAMS = makeVariants(BIOLOGY_GRADE5);
const ENGLISH3_UNIT2_EXAMS = makeVariants(ENGLISH3_UNIT2_TOPICS);

function hasFullChapter(topics: ParsedTopic[], chapter: Topic[]) {
  return topics.length === chapter.length && chapter.every((t) => topics.some((candidate) => candidate.id === t.id));
}

function allowedVariants(topics: ParsedTopic[], exams: ReturnType<typeof makeVariants>) {
  const variants = exams.filter((variant) => variant.items.every((item) =>
    topics.find((t) => t.id === item.topicId)?.exercises.some((ex) => ex.id === item.exerciseId)));
  return variants.length ? { topicCount: topics.length, perTopic: PER_TOPIC, variants } : undefined;
}

/** Gotowy zestaw uruchamiamy wyłącznie dla pełnego rozdziału i aktualnie dozwolonych zadań. */
export function chapterExamFor(subjectId: string, topics: ParsedTopic[]) {
  if (subjectId === 'ang' && hasFullChapter(topics, ENGLISH3_UNIT2_TOPICS)) {
    return allowedVariants(topics, ENGLISH3_UNIT2_EXAMS);
  }
  if (subjectId === 'bio' && hasFullChapter(topics, BIOLOGY_GRADE5)) {
    return allowedVariants(topics, BIOLOGY_EXAMS);
  }
  if (subjectId === 'his' && hasFullChapter(topics, HISTORY_GREECE5)) {
    return allowedVariants(topics, HISTORY_GREECE_EXAMS);
  }
  if (subjectId === 'his') {
    const items = historyChapter1ExamItems(topics);
    return items ? { topicCount: 6, perTopic: PER_TOPIC, variants: [{ id: 'A', label: 'Pełny rozdział', items }] } : undefined;
  }
  if (subjectId === 'mat' && hasFullChapter(topics, MATH_NATURAL5)) {
    return allowedVariants(topics, NATURAL_NUMBERS_EXAMS);
  }
}
