import type { Topic } from '../types';
import { builtin } from './util';

// Kids Can! 3 — str. 18, 19, 22: słownictwo; str. 19, 22, 23: konstrukcje z zakresu sprawdzianu.
// Przykłady i zadania są autorskie. Lekcja Culture (str. 24) nie należy do tego zakresu.
export const ENGLISH3_UNIT2 = 'Unit 2';
type Word = [en: string, pl: string];
const ANIMALS: Word[] = [
  ['leopard', 'lampart'], ['crocodile', 'krokodyl'], ['snake', 'wąż'],
  ['raccoon', 'szop pracz'], ['peacock', 'paw'],
];
const BODY: Word[] = [
  ['fur', 'sierść'], ['teeth', 'zęby'], ['scales', 'łuski'], ['tail', 'ogon'], ['feathers', 'pióra'],
];
const GROUPS: Word[] = [
  ['reptiles', 'gady'], ['mammals', 'ssaki'], ['blood', 'krew'],
  ['lay eggs', 'składać jaja'], ['produce milk', 'wytwarzać mleko'],
];
const SUPPORT: Word[] = [
  ['mammal', 'ssak'], ['reptile', 'gad'], ['turtle', 'żółw'], ['platypus', 'dziobak'],
  ['warm blood', 'ciepła krew'], ['cold blood', 'zimna krew'], ['lays eggs', 'składa jaja'],
  ['produces milk', 'wytwarza mleko'], ['bird', 'ptak'], ['long', 'długi'], ['short', 'krótki'],
];
const WORDS = [...ANIMALS, ...BODY, ...GROUPS, ...SUPPORT].map(([en, pl]) => `${en} = ${pl}`).join('\n');
const line = (q: string, sentence: string, why: string, hint?: string) =>
  `wpisz: ${q} >> ${sentence}${hint ? ` ?? ${hint}` : ''} !! ${why}`;
const choice = (q: string, answer: string, wrong: string[], why: string, sentence?: string, hint?: string) =>
  `wybierz: ${q}${sentence ? ` >> ${sentence}` : ''} | *${answer} | ${wrong.join(' | ')}${hint ? ` ?? ${hint}` : ''} !! ${why}`;
const match = (q: string, words: Word[]) =>
  `pary: ${q} >> ${words.map(([en, pl]) => `${en} = ${pl}`).join(' ; ')} !! ${words.map(([en, pl]) => `${en} – ${pl}`).join('; ')}.`;
const spell = ([en, pl]: Word, prompt = 'Napisz po angielsku') =>
  line(`${prompt}: „${pl}”.`, `[${en}]`, `Poprawna pisownia: ${en}.`);
const hear = ([en, pl]: Word) =>
  `dyktando: Posłuchaj i zapisz po angielsku. >> [${en}] !! ${en} znaczy „${pl}”. Sprawdź kolejność liter.`;
const meaning = ([en, pl]: Word, wrong: Word[], prompt = 'Jak jest po angielsku') =>
  choice(`${prompt} „${pl}”?`, en, wrong.map(([w]) => w), `${en} znaczy „${pl}”.`);

type Lesson = {
  key: string[]; lists: Record<string, string[]>; steps: string[]; pairs: [string, string, string][]; trick: string; checks: string[];
};
function lessonText(l: Lesson) {
  return ['# Najważniejsze', ...l.key,
    ...Object.entries(l.lists).flatMap(([title, rows]) => [`## ${title}`, ...rows]),
    '# Krok po kroku', ...l.steps,
    '# Tak / nie tak', ...l.pairs.map(([yes, no, why]) => `tak: ${yes} | nie: ${no} | bo: ${why}`),
    '# Zapamiętaj', l.trick, '# Sprawdź się', ...l.checks].join('\n');
}
function topic(slug: string, order: number, title: string, description: string,
  drills: string[], a: string[], b: string[], guide: string[], lesson: Lesson): Topic {
  // chapterExams.ts wybiera ostatnie 8 zadań: najpierw 4 wariantu A, potem 4 wariantu B.
  if (a.length !== 4 || b.length !== 4) throw new Error(`Unit 2: niepełny sprawdzian dla ${slug}`);
  return { ...builtin(`b-a3-u2-${slug}`, 'ang', order, title, description, [...drills, ...a, ...b].join('\n'), [3]),
    unit: ENGLISH3_UNIT2, words: WORDS, guide: guide.join('\n'), lesson: lessonText(lesson) };
}
const cards = (words: Word[]) => words.map(([en, pl]) => `${en}: ${pl}`);
function vocabulary(slug: string, order: number, title: string, words: Word[], l: Lesson, extras: string[] = []) {
  const rest = (i: number) => [words[(i + 1) % 5], words[(i + 2) % 5]];
  const variant = (i: 0 | 2) => [
    spell(words[i], 'Zapisz z pamięci'),
    spell(words[i + 1], 'Podaj angielską pisownię'),
    match('Połącz angielskie słówka z tłumaczeniami.', i === 0 ? words.slice(2, 4) : words.slice(0, 2)),
    i === 0 ? meaning(words[4], rest(4), 'Wybierz angielski odpowiednik:') : spell(words[4], 'Podaj angielską pisownię'),
  ];
  return topic(slug, order, title, 'Rozpoznaj znaczenie, zapisz słówka z pamięci i sprawdź pisownię z odsłuchu.',
    [...words.flatMap((w, i) => [meaning(w, rest(i)), spell(w), hear(w)]), ...extras],
    variant(0), variant(2), [...cards(words), ...l.key, l.trick], l);
}
const ANIMAL_TOPIC = vocabulary('zwierzeta', 210, 'Zwierzęta', ANIMALS, {
  key: ['Naucz się pięciu nazw zwierząt ze stron 18–19.', 'Połącz słowo z obrazem w głowie, potem spróbuj napisać je bez patrzenia.'],
  lists: { 'Nazwy zwierząt': cards(ANIMALS) },
  steps: ['Przeczytaj angielską nazwę i powiedz, co znaczy.', 'Zasłoń słowo i zapisz je po angielsku.',
    'Przykład: szop pracz → raccoon. Sprawdź podwójne c i podwójne o.'],
  pairs: [['leopard', 'lepard', 'Po le jest o: le-o-pard.'], ['raccoon', 'racoon', 'W środku są dwa c.'],
    ['peacock', 'peacok', 'Na końcu jest ck.']],
  trick: 'Podziel dłuższe słowa: cro-co-dile, rac-coon, pea-cock.',
  checks: [meaning(ANIMALS[1], [ANIMALS[0], ANIMALS[3]], 'Które słowo oznacza'), spell(ANIMALS[4], 'Sprawdź się, zapisz')],
});
const BODY_TOPIC = vocabulary('cialo', 220, 'Sierść, zęby i inne części ciała', BODY, {
  key: ['Naucz się nazw części ciała i tego, czym pokryte są zwierzęta.', 'Fur to sierść, scales to łuski, a feathers to pióra.'],
  lists: { 'Części ciała': cards(BODY) },
  steps: ['Wyobraź sobie zwierzę, np. pawia albo węża.', 'Powiedz nazwę wskazanej części ciała.',
    'Przykład: paw ma pióra. „Pióra” to feathers.'],
  pairs: [['teeth', 'tooths', 'Liczba mnoga od tooth zmienia oo na ee.'],
    ['tail', 'tale', 'Tail to ogon, a tale to opowieść.'], ['scales', 'scale', 'Łuski to liczba mnoga, dlatego dodaj s.']],
  trick: 'W teeth zapamiętaj ee, w tail – ai, a w feathers – ea.',
  checks: [meaning(BODY[2], [BODY[1], BODY[3]], 'Które słowo oznacza'), spell(BODY[1], 'Sprawdź się, zapisz')],
});
const GROUP_TOPIC = vocabulary('ssaki-gady', 230, 'Ssaki, gady i ich cechy', GROUPS, {
  key: ['Mammal to jeden ssak, mammals to ssaki. Reptile to jeden gad, reptiles to gady.',
    'Samice ssaków wytwarzają mleko dla młodych. Wiele gadów składa jaja.'],
  lists: { 'Słownictwo ze strony 22': cards(GROUPS),
    'Słowa z opisu zwierząt': cards(SUPPORT.slice(0, 8)) },
  steps: ['Sprawdź, czy nazwa oznacza jedno zwierzę, czy całą grupę.', 'Przy zwrocie zapamiętaj oba słowa razem.',
    'Przykład: „składać jaja” to lay eggs. O jednym żółwiu: It lays eggs.'],
  pairs: [['mammals', 'mamals', 'W słowie mammals zapisz podwójne m w środku.'],
    ['lay eggs', 'lie eggs', 'Lay oznacza tu „składać”.'], ['blood', 'blod', 'W środku są dwie litery o.']],
  trick: 'Zapamiętaj parami: lay + eggs i produce + milk. Dziobak to ssak, choć składa jaja.',
  checks: [meaning(GROUPS[3], [GROUPS[4], GROUPS[2]], 'Które wyrażenie oznacza'), spell(GROUPS[0], 'Sprawdź się, zapisz')],
}, [
  meaning(SUPPORT[2], [ANIMALS[1], ANIMALS[2]]), spell(SUPPORT[2]),
  meaning(SUPPORT[4], [SUPPORT[5], GROUPS[2]]), spell(SUPPORT[4]), spell(SUPPORT[5]),
  match('Połącz wyrażenia z opisu zwierzęcia.', [SUPPORT[0], SUPPORT[1], SUPPORT[6], SUPPORT[7]]),
]);

const has = 'Po it, gdy mówisz „ma”, użyj has got. Skrót to it’s got.';
const hasnt = 'Gdy mówisz „nie ma”, użyj hasn’t got. Pełna forma to has not got.';
const is = 'Użyj it is, gdy mówisz, czym coś jest lub jakie jest. Skrót to it’s.';
const isnt = 'Gdy mówisz „nie jest”, użyj it isn’t. Możesz też powiedzieć it is not lub it’s not.';
const ask = 'W pytaniu kolejność to Has + it + got + reszta zdania?';
const yes = 'Na Has it got…? odpowiadamy Yes, it has. W krótkiej odpowiedzi nie dodajemy got.';
const no = 'Przecząca odpowiedź to No, it hasn’t. W krótkiej odpowiedzi nie dodajemy got.';
const gap = (polish: string, sentence: string, why: string) => line(`Uzupełnij: „${polish}”.`, sentence, why);
const pick = (polish: string, right: string, wrong: string[], why: string) =>
  choice(`Wybierz zdanie: „${polish}”.`, right, wrong, why);
const describe = (pl: string, body: string, negative = false) => gap(pl,
  negative ? `It [hasn't got|has not got] ${body}.` : `[It has got|It's got] ${body}.`, negative ? hasnt : has);
const identify = (pl: string, body: string, negative = false) => gap(pl,
  negative ? `[It isn't|It is not|It's not] ${body}.` : `[It is|It's] ${body}.`, negative ? isnt : is);
const question = (pl: string, tail: string) => gap(pl, `[Has it got] ${tail}?`, ask);
const reply = (q: string, positive: boolean) => choice(
  positive ? 'Wybierz krótką odpowiedź „tak”.' : 'Wybierz krótką odpowiedź „nie”.',
  positive ? 'Yes, it has.' : "No, it hasn't.",
  positive ? ['Yes, it is.', 'Yes, it has got.'] : ["No, it isn't.", "No, it hasn't got."],
  positive ? yes : no, q, 'To pytanie o to, czy zwierzę coś ma.');
const haveGuide = ['It has got = It’s got → Ono ma…', 'It hasn’t got = It has not got → Ono nie ma…',
  'It’s got fur. → Ma sierść.', 'It hasn’t got feathers. → Nie ma piór.'];
const isGuide = ['It is = It’s → To jest… / Ono jest…', 'It isn’t = It is not = It’s not → To nie jest…',
  'It is a mammal. → To ssak.', 'It isn’t a reptile. → To nie jest gad.'];
const questionGuide = ['Has it got …? → Czy ono ma…?', 'Yes, it has. → Tak.', 'No, it hasn’t. → Nie.',
  'W krótkiej odpowiedzi nie dopisuj got.'];
const HAVE_TOPIC = topic('has-got', 240, 'It has got / It hasn’t got', 'Opisuj, co zwierzę ma, a czego nie ma.', [
  describe('Ma ogon', 'a tail'), describe('Ma łuski', 'scales'), describe('Ma pióra', 'feathers'),
  describe('Ma sierść', 'fur'), describe('Ma zęby', 'teeth'),
  describe('Nie ma sierści', 'fur', true), describe('Nie ma łusek', 'scales', true),
  describe('Nie ma piór', 'feathers', true), describe('Nie ma zębów', 'teeth', true),
  pick('Ma długi ogon', 'It has got a long tail.', ['It is a long tail.', "It hasn't got a long tail."], has),
  pick('Nie ma krótkiego ogona', "It hasn't got a short tail.", ['It has got a short tail.', "It isn't a short tail."], hasnt),
], [
  gap('Szop ma sierść', 'A raccoon [has got] fur.', has),
  gap('Ono nie ma łusek', 'It [hasn’t got|has not got] scales.', hasnt),
  pick('Ma dużo zębów', 'It has got lots of teeth.', ['It is lots of teeth.', "It hasn't got lots of teeth."], has),
  pick('Nie ma ogona', "It hasn't got a tail.", ['It has got a tail.', "It isn't a tail."], hasnt),
], [
  gap('Lampart ma zęby', 'A leopard [has got] teeth.', has),
  gap('Ono nie ma piór', 'It [has not got|hasn’t got] feathers.', hasnt),
  pick('Ma krótką sierść', "It's got short fur.", ["It's short fur.", "It hasn't got short fur."], has),
  pick('Nie ma długiego ogona', "It hasn't got a long tail.", ['It has got a long tail.', "It isn't a long tail."], hasnt),
], haveGuide, {
  key: ['It has got znaczy „ono ma”. Możesz skrócić to do It’s got.', 'It hasn’t got znaczy „ono nie ma”. Pełny zapis to It has not got.'],
  lists: { 'Ma czy nie ma?': haveGuide.slice(2).map((x) => x.replace(' → ', ': ')) },
  steps: ['Zdecyduj, czy zwierzę to ma, czy nie ma.', 'Dodaj nazwę części ciała i przeczytaj zdanie.',
    'Przykład: „Ma zęby” → It has got teeth.'],
  pairs: [['It has got fur.', 'It have got fur.', 'Z it używamy has.'], ["It hasn't got feathers.", 'It not has got feathers.', 'Not stoi po has: has not got.'],
    ["It's got a tail.", "It's a tail.", 'Got odróżnia „ma ogon” od „to jest ogon”.']],
  trick: 'Ma? Szukaj got. Nie ma? Wstaw not po has albo użyj hasn’t.',
  checks: [pick('Ma ciepłą krew', "It's got warm blood.", ["It isn't warm blood.", "It hasn't got warm blood."], has),
    gap('Wąż nie ma sierści', 'A snake [has not got|hasn’t got] fur.', hasnt)],
});
const IS_TOPIC = topic('it-is', 250, 'It is / It isn’t', 'Powiedz, czym zwierzę jest albo czym nie jest.', [
  identify('To ssak', 'a mammal'), identify('To gad', 'a reptile'),
  identify('To paw', 'a peacock'), identify('To lampart', 'a leopard'),
  identify('To nie jest gad', 'a reptile', true), identify('To nie jest ssak', 'a mammal', true),
  identify('To nie jest wąż', 'a snake', true), identify('To nie jest krokodyl', 'a crocodile', true),
  pick('To szop pracz', "It's a raccoon.", ["It's got a raccoon.", "It isn't a raccoon."], is),
  pick('To nie jest paw', "It's not a peacock.", ["It's got a peacock.", 'It is a peacock.'], isnt),
], [
  identify('To ptak', 'a bird'),
  identify('To nie jest lampart', 'a leopard', true),
  pick('To żółw', 'It is a turtle.', ['It has got a turtle.', 'It is not a turtle.'], is),
  pick('To nie jest szop pracz', 'It is not a raccoon.', ['It is a raccoon.', 'It has not got a raccoon.'], isnt),
], [
  identify('To wąż', 'a snake'),
  identify('To nie jest ptak', 'a bird', true),
  pick('To krokodyl', "It's a crocodile.", ["It's got a crocodile.", "It isn't a crocodile."], is),
  pick('To nie jest żółw', "It isn't a turtle.", ["It's a turtle.", "It hasn't got a turtle."], isnt),
], isGuide, {
  key: ['It is znaczy „to jest”. Krótka forma to It’s.', 'It isn’t znaczy „to nie jest”. Możesz też napisać It is not lub It’s not.'],
  lists: { 'Jest czy nie jest?': isGuide.slice(2).map((x) => x.replace(' → ', ': ')) },
  steps: ['Sprawdź, czy opisujesz, czym jest zwierzę, czy co ma.', 'Przy nazwie jednego zwierzęcia użyj a, np. a reptile.',
    'Przykład: „To gad” → It is a reptile. „To nie jest gad” → It isn’t a reptile.'],
  pairs: [['It is a bird.', 'It has got a bird.', 'Is mówi „jest”; has got mówi „ma”.'],
    ["It isn't a mammal.", 'It not is a mammal.', 'Pełna forma to is not, w tej kolejności.'],
    ["It's a snake.", 'Its a snake.', 'W It’s apostrof zastępuje brakującą literę z It is.']],
  trick: 'It’s a bird = to ptak. It’s got feathers = ma pióra. Wypatruj got.',
  checks: [pick('To dziobak', 'It is a platypus.', ['It has got a platypus.', "It isn't a platypus."], is),
    identify('To nie jest dziobak', 'a platypus', true)],
});
const ASK_TOPIC = topic('has-it-got', 260, 'Has it got…? Pytania i odpowiedzi', 'Układaj pytania o cechy zwierzęcia i odpowiadaj krótko.', [
  question('Czy ma sierść?', 'fur'), question('Czy ma zęby?', 'teeth'), question('Czy ma ogon?', 'a tail'),
  question('Czy ma łuski?', 'scales'), question('Czy ma pióra?', 'feathers'),
  reply('Has it got fur?', true), reply('Has it got scales?', false),
  gap('Odpowiedz „tak” na pytanie o to, czy ma ogon', 'Yes, it [has].', yes),
  gap('Odpowiedz „nie” na pytanie o to, czy ma zęby', "No, it [hasn't|has not].", no),
], [
  question('Czy ma długi ogon?', 'a long tail'),
  reply('Has it got feathers?', true), reply('Has it got a short tail?', false),
  pick('Czy ma ciepłą krew?', 'Has it got warm blood?', ['It has got warm blood.', 'Has got it warm blood?'], ask),
], [
  question('Czy ma krótką sierść?', 'short fur'),
  reply('Has it got teeth?', true), reply('Has it got a long tail?', false),
  pick('Czy ma zimną krew?', 'Has it got cold blood?', ['It has got cold blood.', 'Has got it cold blood?'], ask),
], questionGuide, {
  key: ['Zacznij pytanie od Has, potem daj it i got.', 'Odpowiedz Yes, it has albo No, it hasn’t. W krótkiej odpowiedzi pomiń got.'],
  lists: { 'Pytanie i odpowiedzi': ['Has it got a tail?: Czy ma ogon?', 'Yes, it has.: Tak, ma.', 'No, it hasn’t.: Nie, nie ma.'] },
  steps: ['Weź zdanie It has got… i przesuń Has na początek.', 'Na końcu postaw znak zapytania.',
    'Przykład: It has got scales. → Has it got scales?'],
  pairs: [['Has it got fur?', 'It has got fur?', 'W szkolnym wzorze pytania Has stoi na początku.'],
    ['Yes, it has.', 'Yes, it is.', 'Pytanie zaczęło się od Has, więc odpowiedź ma has.'],
    ["No, it hasn't.", "No, it hasn't got.", 'W krótkiej odpowiedzi zostaje samo hasn’t.']],
  trick: 'Pytanie: Has — it — got. Odpowiedź: Yes — it — has / No — it — hasn’t.',
  checks: [question('Czy ma krótki ogon?', 'a short tail'), reply('Has it got warm blood?', true)],
});

export const ENGLISH3_UNIT2_TOPICS = [ANIMAL_TOPIC, BODY_TOPIC, GROUP_TOPIC, HAVE_TOPIC, IS_TOPIC, ASK_TOPIC];
export const ENGLISH3_UNIT2_FLASHCARDS: Word[] = [
  ...[...ANIMALS, ...BODY, ...GROUPS].map(([en, pl]): Word => [`Powiedz i zapisz po angielsku: ${pl}.`, en]),
  ['Jak powiesz: „Ma łuski”?', "It has got scales. / It's got scales."],
  ['Jak powiesz: „Nie ma piór”?', "It hasn't got feathers."],
  ['Jak powiesz: „To jest ssak”?', "It is a mammal. / It's a mammal."],
  ['Jak powiesz: „To nie jest gad”?', "It isn't a reptile."],
  ['Jak zapytasz: „Czy ma ogon”?', 'Has it got a tail?'],
  ['Has it got a tail? Odpowiedz krótko „tak” i „nie”.', "Yes, it has. / No, it hasn't."],
];
