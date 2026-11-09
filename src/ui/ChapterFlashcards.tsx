import { useState } from 'react';
import './history-chapter.css';

/** Fiszki służą do powtórki bez zapisywania ocen lub punktów. */
export function ChapterFlashcards({ cards }: { cards: [string, string][] }) {
  const [card, setCard] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const move = (n: number) => { setCard(n); setRevealed(false); };
  return <div className="greece-flashcard" aria-label="Fiszki do samodzielnej powtórki">
    <p className="muted">Powiedz odpowiedź własnymi słowami. Dopiero potem ją odsłoń. Fiszki nie są oceniane.</p>
    <small>Fiszka {card + 1} z {cards.length}</small>
    <h3>{cards[card][0]}</h3>
    {revealed ? <p className="greece-card-answer" role="status">{cards[card][1]}</p> : <button className="btn btn-primary" onClick={() => setRevealed(true)}>Pokaż odpowiedź</button>}
    <div className="greece-actions">
      <button className="btn btn-sm" disabled={card === 0} onClick={() => move(card - 1)}>Poprzednia fiszka</button>
      <button className="btn btn-sm" onClick={() => move(card === cards.length - 1 ? 0 : card + 1)}>{card === cards.length - 1 ? 'Od początku' : 'Następna fiszka'}</button>
    </div>
  </div>;
}
