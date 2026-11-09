import { BIOLOGY_CHAPTER1, BIOLOGY_FLASHCARDS, BIOLOGY_GRADE5 } from '../content/biology5';
import { chapterExamFor } from '../content/chapterExams';
import type { ParsedTopic } from '../types';
import { ChapterFlashcards } from './ChapterFlashcards';
import { practice, useApp } from './hooks';

export function BiologyChapterTools({ topics }: { topics: ParsedTopic[] }) {
  const { go } = useApp();
  const exam = chapterExamFor('bio', topics);
  const first = topics.find((t) => t.id === BIOLOGY_GRADE5[0].id);
  const recap = topics.find((t) => t.id === BIOLOGY_GRADE5.at(-1)?.id);

  return <section className="card greece-tools" aria-label="Pomoc w nauce biologii">
    <div>
      <span className="label">Dział 1 · Poznajemy biologię</span>
      <h2>Jak pracuje biolog?</h2>
      <p>Po krótkiej lekcji spróbuj odpowiedzieć na fiszki bez patrzenia. Gdy umiesz już wyjaśnić najważniejsze pojęcia, wybierz sprawdzian.</p>
    </div>
    <div className="greece-actions">
      {first && <button className="btn btn-primary" onClick={() => go({ name: 'learn', topicId: first.id, nonce: Date.now(), from: 'subject' })}>Zacznij naukę</button>}
      {recap && <button className="btn" onClick={() => go({ name: 'sheet', topicIds: [recap.id], title: 'Ściąga: poznajemy biologię', from: 'subject', subjectId: 'bio' })}>Ściąga rozdziału</button>}
      {exam?.variants.map((v) => <button className="btn" key={v.id} onClick={() => go(practice({
        kind: 'test', subjectId: 'bio', unit: BIOLOGY_CHAPTER1, title: `Poznajemy biologię — ${v.label}`,
        topicIds: topics.map((t) => t.id), count: v.items.length, items: v.items,
      }))}>Sprawdzian {v.id} · {v.items.length} pytań</button>)}
    </div>
    <details className="greece-recall">
      <summary>Powtórz z fiszkami</summary>
      <ChapterFlashcards cards={BIOLOGY_FLASHCARDS} />
    </details>
  </section>;
}
