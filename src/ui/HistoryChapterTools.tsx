import { useState } from 'react';
import { GREECE_COMPARISON, GREECE_DATES, GREECE_FLASHCARDS, HISTORY_CHAPTER2, HISTORY_GREECE5 } from '../content/historyGreece5';
import { chapterExamFor } from '../content/chapterExams';
import type { ParsedTopic } from '../types';
import { practice, useApp } from './hooks';
import { ChapterFlashcards } from './ChapterFlashcards';

/** Narzędzia jednego rozdziału; nie dopisują ocen ani punktów za odsłonięcie fiszki. */
export function HistoryChapterTools({ topics }: { topics: ParsedTopic[] }) {
  const { go } = useApp();
  const [view, setView] = useState<'cards' | 'dates' | 'compare'>('cards');
  const exam = chapterExamFor('his', topics);
  const first = topics.find((t) => t.id === HISTORY_GREECE5[0].id);
  const recap = topics.find((t) => t.id === HISTORY_GREECE5[HISTORY_GREECE5.length - 1].id);
  return <section className="card greece-tools" aria-label="Pomoc w nauce starożytnej Grecji">
    <div>
      <span className="label">Rozdział 2 · Starożytna Grecja</span>
      <h2>Najpierw zrozum, potem sprawdź</h2>
      <p>Jeden temat naraz: krótka lekcja → ćwiczenia → sprawdzian. Jutro wróć do tego, co było trudne.</p>
    </div>
    <div className="greece-actions">
      {first && <button className="btn btn-primary" onClick={() => go({ name: 'learn', topicId: first.id, nonce: Date.now(), from: 'subject' })}>Zacznij naukę</button>}
      {recap && <button className="btn" onClick={() => go({ name: 'sheet', topicIds: [recap.id], title: 'Ściąga: starożytna Grecja', from: 'subject', subjectId: 'his' })}>Ściąga rozdziału</button>}
      {exam?.variants.map((v) => <button className="btn" key={v.id} onClick={() => go(practice({ kind: 'test', subjectId: 'his', unit: HISTORY_CHAPTER2, title: `Starożytna Grecja — ${v.label}`, topicIds: topics.map((t) => t.id), count: v.items.length, items: v.items.map((item) => ({ ...item })) }))}>Sprawdzian {v.id} · {v.items.length} pytania</button>)}
    </div>
    <details className="greece-recall">
      <summary>Przypomnij sobie: fiszki, daty, Ateny a Sparta</summary>
      <div className="greece-views" role="group" aria-label="Sposób powtórki">
        <button className="btn btn-sm" aria-pressed={view === 'cards'} onClick={() => setView('cards')}>Fiszki</button>
        <button className="btn btn-sm" aria-pressed={view === 'dates'} onClick={() => setView('dates')}>Oś czasu</button>
        <button className="btn btn-sm" aria-pressed={view === 'compare'} onClick={() => setView('compare')}>Ateny a Sparta</button>
      </div>
      <div hidden={view !== 'cards'}><ChapterFlashcards cards={GREECE_FLASHCARDS} /></div>
      {view === 'dates' && <div className="greece-timeline">
        <p>Od dawniej do później. <b>Przed naszą erą większa liczba oznacza wcześniejszy rok.</b> Okresy oznaczone wiekiem mogą obejmować kilka punktowych dat.</p>
        <ol>{GREECE_DATES.map(([date, event]) => <li key={date}><b>{date}</b><span>{event}</span></li>)}</ol>
      </div>}
      {view === 'compare' && <div className="greece-compare">
        <p>Oba miasta były greckimi polis. Łączyły je język i wierzenia, różniły się organizacją życia.</p>
        <table><caption>Ateny i Sparta — najważniejsze różnice</caption><thead><tr><th scope="col">Co porównuję?</th><th scope="col">Ateny</th><th scope="col">Sparta</th></tr></thead>
          <tbody>{GREECE_COMPARISON.map(([feature, athens, sparta]) => <tr key={feature}><th scope="row">{feature}</th><td>{athens}</td><td>{sparta}</td></tr>)}</tbody></table>
      </div>}
    </details>
  </section>;
}
