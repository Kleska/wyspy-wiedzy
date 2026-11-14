import { chapterExamFor } from '../content/chapterExams';
import { ENGLISH3_UNIT2, ENGLISH3_UNIT2_FLASHCARDS, ENGLISH3_UNIT2_TOPICS } from '../content/english3Unit2';
import type { ParsedTopic } from '../types';
import { ChapterFlashcards } from './ChapterFlashcards';
import { practice, useApp } from './hooks';

export function English3Unit2Tools({ topics }: { topics: ParsedTopic[] }) {
  const { go } = useApp();
  const exam = chapterExamFor('ang', topics);
  const ids = new Set(ENGLISH3_UNIT2_TOPICS.map((t) => t.id));
  const chapter = topics.filter((t) => ids.has(t.id));
  const first = chapter[0];

  return <section className="card greece-tools" aria-label="Pomoc w nauce Unit 2">
    <div>
      <span className="label">Unit 2 · Angielski, klasa 3</span>
      <h2>What’s amazing about animals?</h2>
      <p>Znaczenie i pisownia słówek ze stron 18, 19 i 22. Naucz się też opisywać zwierzęta i pytać o ich cechy.</p>
    </div>
    <div className="greece-actions">
      {first && <button className="btn btn-primary" onClick={() => go({ name: 'learn', topicId: first.id, nonce: Date.now(), from: 'subject' })}>Zacznij naukę</button>}
      {first && <button className="btn" onClick={() => go({ name: 'sheet', topicIds: chapter.map((t) => t.id), title: 'Ściąga: Unit 2 – zwierzęta', from: 'subject', subjectId: 'ang' })}>Ściąga Unit 2</button>}
      {exam?.variants.map((v) => <button className="btn" key={v.id} onClick={() => go(practice({
        kind: 'test', subjectId: 'ang', unit: ENGLISH3_UNIT2, title: `Unit 2 – zwierzęta: ${v.label}`,
        topicIds: chapter.map((t) => t.id), count: v.items.length, items: v.items,
      }))}>Sprawdzian {v.id} · {v.items.length} pytania</button>)}
    </div>
    <details className="greece-recall">
      <summary>Powtórz z fiszkami</summary>
      <ChapterFlashcards cards={ENGLISH3_UNIT2_FLASHCARDS} />
    </details>
  </section>;
}
