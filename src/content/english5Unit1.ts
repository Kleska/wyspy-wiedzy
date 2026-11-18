import type { Topic } from '../types';
import { builtin } from './util';

// Unit 1: materiał autorski na podstawie przesłanych stron o szkole i Present Simple.
export const ENGLISH5_UNIT1 = 'Unit 1';
type Word = [string, string];
const SUBJECTS: Word[] = [
  ['Art', 'plastyka'], ['Computer Studies', 'informatyka'], ['English', 'język angielski'],
  ['French', 'język francuski'], ['Geography', 'geografia'], ['History', 'historia'],
  ['Maths', 'matematyka'], ['Music', 'muzyka'], ['PE', 'wychowanie fizyczne'], ['Science', 'przyroda'],
];
const ITEMS: Word[] = [
  ['calculator', 'kalkulator'], ['dictionary', 'słownik'], ['laptop', 'laptop'], ['map', 'mapa'],
  ['paints', 'farby'], ['pencil case', 'piórnik'], ['rubber', 'gumka do mazania'],
  ['ruler', 'linijka'], ['scissors', 'nożyczki'], ['trainers', 'buty sportowe'],
];
const PLACES: Word[] = [
  ['canteen', 'stołówka'], ['classroom', 'sala lekcyjna'], ['computer room', 'pracownia komputerowa'],
  ['gym', 'sala gimnastyczna'], ['hall', 'hol szkolny'], ['library', 'biblioteka'],
  ['playground', 'plac zabaw'], ['staff room', 'pokój nauczycielski'],
  ['bell', 'dzwonek'], ['assembly', 'apel szkolny'], ['boarding school', 'szkoła z internatem'],
];
const ROUTINE: Word[] = [
  ['wake up', 'budzić się'], ['get up', 'wstawać'], ['have breakfast', 'jeść śniadanie'],
  ['walk to school', 'iść pieszo do szkoły'], ['listen to music', 'słuchać muzyki'],
  ['study', 'uczyć się'], ['play sports', 'uprawiać sport'], ['rest', 'odpoczywać'],
  ['finish', 'kończyć'], ['at home', 'w domu'], ['at school', 'w szkole'],
  ['in class', 'na lekcji'], ['late for class', 'spóźniony na lekcję'],
];
const HOBBIES: Word[] = [
  ['do ballet', 'tańczyć w balecie'], ['do judo', 'uprawiać judo'], ['do karate', 'uprawiać karate'],
  ['do pottery', 'zajmować się garncarstwem'], ['play basketball', 'grać w koszykówkę'],
  ['play chess', 'grać w szachy'], ['play football', 'grać w piłkę nożną'], ['play tennis', 'grać w tenisa'],
  ['play the drums', 'grać na perkusji'], ['play the guitar', 'grać na gitarze'],
  ['play the piano', 'grać na pianinie'], ['play in a band', 'grać w zespole'],
];
const TIME: Word[] = [
  ['Monday', 'poniedziałek'], ['Tuesday', 'wtorek'], ['Wednesday', 'środa'], ['Thursday', 'czwartek'],
  ['Friday', 'piątek'], ['Saturday', 'sobota'], ['Sunday', 'niedziela'],
  ['at nine o’clock', 'o dziewiątej'], ['at the weekend', 'w weekend'], ['at lunchtime', 'w porze lunchu'],
  ['in the morning', 'rano'], ['on Monday', 'w poniedziałek'], ['on Friday morning', 'w piątek rano'],
  ['on a weekday', 'w dzień powszedni'],
];
const PHRASES: Word[] = [
  ["What's your name?", 'Jak masz na imię?'], ['Where do you live?', 'Gdzie mieszkasz?'],
  ['How do you spell that?', 'Jak to przeliterować?'], ["What's your email address?", 'Jaki jest twój adres e-mail?'],
  ["What's your phone number?", 'Jaki jest twój numer telefonu?'], ['Can I help you?', 'Czy mogę ci pomóc?'],
  ['Hurry up!', 'Pospiesz się!'], ["We're late!", 'Jesteśmy spóźnieni!'],
  ['What a mess!', 'Ale bałagan!'], ['join a club', 'zapisać się do klubu'],
];
const EXTRA: Word[] = [
  ['always', 'zawsze'], ['usually', 'zazwyczaj'], ['often', 'często'], ['sometimes', 'czasami'], ['never', 'nigdy'],
  ['boring', 'nudny'], ['bored', 'znudzony'], ['noisy', 'hałaśliwy'], ['exciting', 'ekscytujący'],
  ['favourite', 'ulubiony'], ['every day', 'codziennie'], ['in the evening', 'wieczorem'],
];
// Jeden słowniczek dla całego działu zapewnia tłumaczenia również w zadaniach z gramatyki.
const WORDS = [...SUBJECTS, ...ITEMS, ...PLACES, ...ROUTINE, ...HOBBIES, ...TIME, ...PHRASES, ...EXTRA]
  .map(([en, pl]) => `${en} = ${pl}`).join('\n');
const cards = (words: Word[]) => words.map(([en, pl]) => `${en}: ${pl}`).join('\n');
const choice = (prompt: string, answer: string, wrong: string[], why: string, sentence?: string, hint?: string) =>
  `wybierz: ${prompt}${sentence ? ` >> ${sentence}` : ''} | *${answer} | ${wrong.join(' | ')}${hint ? ` ?? ${hint}` : ''} !! ${why}`;
const fill = (prompt: string, sentence: string, why: string, hint?: string) =>
  `wpisz: ${prompt} >> ${sentence}${hint ? ` ?? ${hint}` : ''} !! ${why}`;
function vocab(slug: string, order: number, title: string, words: Word[], intro: string, example: string): Topic {
  const exercises = words.flatMap(([en, pl], i) => {
    const wrong = [words[(i + 1) % words.length][0], words[(i + 2) % words.length][0]];
    return [choice(`Jak powiesz po angielsku „${pl}”?`, en, wrong, `${en} to „${pl}”.`),
      fill(`Napisz po angielsku: „${pl}”.`, `[${en.replace('’', "'")}]`, `${en} to „${pl}”.`)];
  });
  const [a, b, c] = words;
  const lesson = `# Najważniejsze
${intro}
Ucz się małymi porcjami: poznaj znaczenie, a potem zapisz słowo z pamięci.
## Słówka i zwroty
${cards(words)}
# Krok po kroku
Przeczytaj słowo po angielsku, potem jego polskie znaczenie.
Zasłoń angielskie słowo i spróbuj je napisać.
Przykład: ${example}
# Tak / nie tak
tak: ${a[0]} = ${a[1]} | nie: ${a[0]} = ${b[1]} | bo: ${b[1]} to ${b[0]}.
tak: ${b[0]} = ${b[1]} | nie: ${b[0]} = ${c[1]} | bo: ${c[1]} to ${c[0]}.
tak: ${c[0]} = ${c[1]} | nie: ${c[0]} = ${a[1]} | bo: ${a[1]} to ${a[0]}.
# Zapamiętaj
Powtórz trudne słowa po kilku minutach i następnego dnia.
# Sprawdź się
${choice(`Które wyrażenie znaczy „${a[1]}”?`, a[0], [b[0], c[0]], `${a[0]} oznacza „${a[1]}”.`)}
${choice(`Które wyrażenie znaczy „${b[1]}”?`, b[0], [c[0], a[0]], `${b[0]} oznacza „${b[1]}”.`)}
`;
  return { ...builtin(`b-a5-u1-${slug}`, 'ang', order, title, 'Poznaj znaczenie i pisownię słów oraz zwrotów.', exercises.join('\n'), [5]),
    unit: ENGLISH5_UNIT1, words: WORDS, guide: words.map(([en, pl]) => `${en} — ${pl}`).join('\n'), lesson: lesson.trim() };
}
type Grammar = { slug: string; order: number; title: string; key: string[]; guide: string[]; steps: string[];
  pairs: [string, string, string][]; trick: string; checks: string[]; tasks: string[] };
function grammar(g: Grammar): Topic {
  const lesson = ['# Najważniejsze', ...g.key, '# Krok po kroku', ...g.steps, '# Tak / nie tak',
    ...g.pairs.map(([yes, no, why]) => `tak: ${yes} | nie: ${no} | bo: ${why}`), '# Zapamiętaj', g.trick,
    '# Sprawdź się', ...g.checks].join('\n');
  return { ...builtin(`b-a5-u1-${g.slug}`, 'ang', g.order, g.title, 'Poznaj zasadę i przećwicz ją w krótkich zdaniach.', g.tasks.join('\n'), [5]),
    unit: ENGLISH5_UNIT1, words: WORDS, guide: g.guide.join('\n'), lesson };
}
const affirm = grammar({
  slug:'twierdzenia', order:150, title:'Present Simple — zdania twierdzące',
  key:['Present Simple opisuje zwyczaje, powtarzane czynności i fakty.', 'Po he, she i it zmieniamy formę czasownika, najczęściej dodając -s.'],
  guide:['I / you / we / they play; he / she / it plays.', 'watch → watches; go → goes; study → studies; play → plays.', 'have → has.'],
  steps:['Sprawdź, kto wykonuje czynność.', 'Dla he, she lub it dodaj odpowiednią końcówkę.', 'Przykład: She watches TV. — Ona ogląda telewizję.'],
  pairs:[['He plays.', 'He play.', 'Po he dodajemy zwykle -s.'], ['She watches.', 'She watchs.', 'Po -ch dodajemy -es.'], ['He studies.', 'He studys.', 'Po spółgłosce y zmienia się na ies.']],
  trick:'He, she, it — pamiętaj o końcówce!',
  checks:[choice('Wybierz poprawną formę.', 'goes', ['go','gos'], 'Po go dodajemy -es.', 'He ___ to the gym.', 'Po polsku: On chodzi na salę gimnastyczną.'),
    choice('Uzupełnij zdanie.', 'has', ['have','haves'], 'Have zmienia się na has.', 'My sister ___ breakfast.', 'Po polsku: Moja siostra je śniadanie.')],
  tasks:[
    choice('Wybierz poprawną formę.', 'plays',['play','playing'],'Po she dodajemy -s.','She ___ tennis.','Po polsku: Ona gra w tenisa.'),
    choice('Wybierz poprawną formę.', 'walk',['walks','walking'],'Po they zostaje forma podstawowa.','They ___ to school.','Po polsku: Oni chodzą pieszo do szkoły.'),
    choice('Wybierz poprawną formę.', 'watches',['watchs','watch'],'Po -ch dodajemy -es.','He ___ TV.','Po polsku: On ogląda telewizję.'),
    choice('Wybierz poprawną formę.', 'studies',['studys','study'],'Spółgłoska + y zmienia się na -ies.','Mia ___ English.','Po polsku: Mia uczy się angielskiego.'),
    fill('Uzupełnij formę czasownika play.', 'My brother [plays] football.', 'My brother to he, więc plays.', 'Po polsku: Mój brat gra w piłkę.'),
    fill('Uzupełnij formę czasownika go.', 'She [goes] to school.', 'Go → goes.', 'Po polsku: Ona chodzi do szkoły.'),
    fill('Uzupełnij formę czasownika have.', 'He [has] breakfast.', 'Have → has.', 'Po polsku: On je śniadanie.'),
    fill('Uzupełnij formę czasownika do.', 'She [does] karate.', 'Do → does.', 'Po polsku: Ona uprawia karate.'),
    fill('Uzupełnij formę czasownika listen.', 'I [listen] to music.', 'Po I forma podstawowa: listen.', 'Po polsku: Słucham muzyki.'),
    fill('Uzupełnij formę czasownika study.', 'Ola [studies] Maths.', 'Study → studies.', 'Po polsku: Ola uczy się matematyki.'),
    choice('Wybierz poprawne zdanie.', 'He plays chess.', ['He play chess.','He playing chess.'], 'He + plays.', undefined, 'Po polsku: On gra w szachy.'),
    choice('Uzupełnij.', 'have',['has','haves'], 'Po we zostaje have.', 'We ___ breakfast.', 'Po polsku: Jemy śniadanie.'),
  ],
});
const negatives = grammar({
  slug:'przeczenia', order:160, title:'Present Simple — przeczenia',
  key:["I, you, we i they łączą się z don't.", "He, she i it łączą się z doesn't. Po don't i doesn't czasownik ma podstawową formę."],
  guide:["I / you / we / they don't play.", "He / she / it doesn't play.", "Po doesn't nie dodawaj -s do czasownika."],
  steps:['Ustal, kto wykonuje czynność.', "Wybierz don't albo doesn't i użyj podstawowej formy czasownika.", "Przykład: She doesn't play chess. — Ona nie gra w szachy."],
  pairs:[["She doesn't play.","She doesn't plays.","Po doesn't użyj play bez -s."],["They don't walk.","They doesn't walk.","Z they używamy don't."],["He doesn't study.","He don't study.","Z he używamy doesn't."]],
  trick:"W doesn't jest już końcówka — główny czasownik zostaje bez -s.",
  checks:[choice('Uzupełnij przeczenie.', "doesn't",["don't",'is'],"Z it używamy doesn't.", 'It ___ work.', 'Po polsku: To nie działa.'),
    choice('Wybierz poprawne zdanie.', "We don't dance.",["We doesn't dance.","We don't dances."],"Po we użyj don't i dance.",undefined,'Po polsku: My nie tańczymy.')],
  tasks:[
    choice('Uzupełnij przeczenie.', "don't",["doesn't",'am not'],"Z I używamy don't.", 'I ___ play chess.', 'Po polsku: Nie gram w szachy.'),
    choice('Uzupełnij przeczenie.', "doesn't",["don't",'is'],"Z he używamy doesn't.", 'He ___ like Maths.', 'Po polsku: On nie lubi matematyki.'),
    choice('Wybierz poprawne zdanie.', "She doesn't play tennis.",["She doesn't plays tennis.","She don't play tennis."],"Po doesn't jest play.",undefined,'Po polsku: Ona nie gra w tenisa.'),
    fill('Wpisz przeczenie: don’t lub doesn’t.', 'We [don\'t|do not] play football.', "Z we: don't.", 'Po polsku: Nie gramy w piłkę.'),
    fill('Wpisz przeczenie: don’t lub doesn’t.', 'My sister [doesn\'t|does not] walk to school.', "My sister to she: doesn't.", 'Po polsku: Moja siostra nie chodzi pieszo do szkoły.'),
    fill('Wpisz formę czasownika listen.', 'He doesn\'t [listen] to music.', "Po doesn't jest forma podstawowa.", 'Po polsku: On nie słucha muzyki.'),
    fill('Wpisz formę czasownika study.', 'She doesn\'t [study] French.', "Po doesn't jest study.", 'Po polsku: Ona nie uczy się francuskiego.'),
    choice('Uzupełnij.', "don't",["doesn't",'is not'],"You łączy się z don't.", 'You ___ like Art.', 'Po polsku: Nie lubisz plastyki.'),
    choice('Uzupełnij.', "doesn't",["don't",'are not'],"My dad to he.", 'My dad ___ play the guitar.', 'Po polsku: Mój tata nie gra na gitarze.'),
    choice('Wybierz poprawną formę.', 'go',['goes','going'],"Po doesn't użyj go.", "She doesn't ___ to school on Sunday.", 'Po polsku: Ona nie chodzi do szkoły w niedzielę.'),
  ],
});
const questions = grammar({
  slug:'pytania', order:170, title:'Present Simple — pytania i odpowiedzi',
  key:['Pytanie zaczynamy od do lub does, potem stawiamy osobę i podstawową formę czasownika.', 'Do łączy się z I, you, we, they; does łączy się z he, she, it.'],
  guide:['Do you play? — Yes, I do. / No, I don’t.', 'Does she play? — Yes, she does. / No, she doesn’t.', 'Po does używaj podstawowej formy: Does he like…?'],
  steps:['Ustal, czy osobą jest he, she, it czy inny zaimek.', 'Wybierz Does lub Do; czasownik zostaje w podstawowej formie.', 'Przykład: Does he play? — Yes, he does.'],
  pairs:[['Does she like Maths?', 'Does she likes Maths?', 'Po does jest like bez -s.'], ['Do they play?', 'Does they play?', 'Z they używamy do.'], ['Yes, he does.', 'Yes, he do.', 'W krótkiej odpowiedzi dla he używamy does.']],
  trick:'Does już zawiera końcówkę — później jest play, like, study.',
  checks:[choice('Uzupełnij pytanie.', 'Do',['Does','Is'],'Z we używamy Do.','___ we need a ruler?', 'Po polsku: Czy potrzebujemy linijki?'),
    choice('Wybierz krótką odpowiedź.', 'Yes, she does.',['Yes, she do.','Yes, she is.'],'W odpowiedzi powtarzamy she i does.','Does she swim?', 'Po polsku: Czy ona pływa? — Tak.')],
  tasks:[
    choice('Uzupełnij pytanie.', 'Do',['Does','Are'],'Z you pytanie zaczyna się od Do.','___ you play the piano?', 'Po polsku: Czy grasz na pianinie?'),
    choice('Uzupełnij pytanie.', 'Does',['Do','Is'],'Z he pytanie zaczyna się od Does.','___ he walk to school?', 'Po polsku: Czy on chodzi pieszo do szkoły?'),
    choice('Wybierz poprawne pytanie.', 'Does she like Music?',['Does she likes Music?','Do she likes Music?'],'Po does stoi like.',undefined, 'Po polsku: Czy ona lubi muzykę?'),
    choice('Wybierz krótką odpowiedź.', 'Yes, they do.',['Yes, they does.','Yes, they are.'],'Z they w krótkiej odpowiedzi używamy do.','Do they play chess?', 'Po polsku: Czy oni grają w szachy? — Tak.'),
    choice('Wybierz krótką odpowiedź.', "No, he doesn't.",["No, he don't.","No, he isn't."],"Dla he: No, he doesn't.",'Does he play football?', 'Po polsku: Czy on gra w piłkę? — Nie.'),
    fill('Wpisz do albo does.', '[Do] you like Science?', 'Z you używamy Do.', 'Po polsku: Czy lubisz przyrodę?'),
    fill('Wpisz do albo does.', '[Does] your sister study French?', 'Your sister to she, więc Does.', 'Po polsku: Czy twoja siostra uczy się francuskiego?'),
    fill('Uzupełnij formę czasownika play.', 'Does Mia [play] tennis?', 'Po does jest play.', 'Po polsku: Czy Mia gra w tenisa?'),
    fill('Dokończ krótką odpowiedź.', 'Do they like PE? Yes, they [do].', 'They łączy się z do.', 'Po polsku: Czy lubią WF? — Tak.'),
    fill('Dokończ krótką odpowiedź.', "Does he play chess? No, he [doesn't|does not].", "He łączy się z doesn't.", 'Po polsku: Czy on gra w szachy? — Nie.'),
    choice('Uzupełnij pytanie.', 'do',['does','are'],'Z they używamy do.','Where ___ they live?', 'Po polsku: Gdzie oni mieszkają?'),
  ],
});
const frequency = grammar({
  slug:'czestotliwosc', order:180, title:'Jak często? Always, usually, often…',
  key:['Always to zawsze, usually — zazwyczaj, often — często, sometimes — czasami, never — nigdy.', 'Przed zwykłym czasownikiem stawiamy je zwykle przed nim, a po am, is, are — po formie to be.'],
  guide:['always — zawsze · usually — zazwyczaj · often — często · sometimes — czasami · never — nigdy.', 'I usually play. · She is often late.'],
  steps:['Wybierz słowo odpowiadające częstotliwości.', 'Sprawdź, czy w zdaniu jest zwykły czasownik, czy am / is / are.', 'Przykład: I usually play. — Zazwyczaj gram.'],
  pairs:[['I often study.', 'I study often always.', 'Often stoi przed zwykłym czasownikiem.'], ['She is always late.', 'She always is late never.', 'Po is stawiamy tu always.'], ['never = nigdy', 'never = zawsze', 'Zawsze to always.']],
  trick:'Przed play, listen, study; po am, is, are.',
  checks:[choice('Co oznacza often?', 'często',['nigdy','zawsze'],'Often oznacza często.'),
    choice('Wybierz poprawny szyk.', 'He is usually tired.',['He usually tired is.','He tired is usually.'],'Usually stoi tu po is.',undefined,'Po polsku: On jest zazwyczaj zmęczony.')],
  tasks:[
    choice('Co oznacza always?', 'zawsze',['czasami','nigdy'],'Always to zawsze.'),
    choice('Co oznacza never?', 'nigdy',['często','zazwyczaj'],'Never to nigdy.'),
    choice('Co oznacza sometimes?', 'czasami',['zawsze','nigdy'],'Sometimes to czasami.'),
    choice('Jak powiedzieć „zazwyczaj”?', 'usually',['never','sometimes'],'Usually to zazwyczaj.'),
    choice('Wybierz poprawny szyk.', 'I usually get up at seven.',['I get usually up at seven.','I up usually get at seven.'],'Usually stoi przed get up.',undefined,'Po polsku: Zazwyczaj wstaję o siódmej.'),
    choice('Wybierz poprawny szyk.', 'She is often late.',['She often late is.','She late is often.'],'Often stoi po is.',undefined,'Po polsku: Ona często się spóźnia.'),
    fill('Napisz po angielsku: „nigdy”.', '[never]', 'Never to nigdy.'),
    fill('Napisz po angielsku: „zawsze”.', '[always]', 'Always to zawsze.'),
    fill('Napisz po angielsku: „czasami”.', '[sometimes]', 'Sometimes to czasami.'),
    choice('Uzupełnij zdanie: nigdy.', 'never',['always','often'],'Never oznacza nigdy.','I ___ play chess.', 'Po polsku: Nigdy nie gram w szachy.'),
    choice('Uzupełnij zdanie: często.', 'often',['never','always'],'Often oznacza często.','They ___ play football.', 'Po polsku: Oni często grają w piłkę.'),
  ],
});
const hobbyGrammar = grammar({
  slug:'do-play', order:195, title:'Hobby: do, play i play the',
  key:['Do używamy w poznanych zwrotach z karate, judo, baletem i garncarstwem.', 'Play łączymy z grami i sportami, a play the — z instrumentami muzycznymi.'],
  guide:['do karate, do judo, do ballet, do pottery.', 'play football, play tennis, play chess.', 'play the guitar, play the piano, play the drums.'],
  steps:['Sprawdź, czy chodzi o znany zwrot z do, grę lub instrument.', 'Dobierz do, play albo play the.', 'Przykład: I play the piano. — Gram na pianinie.'],
  pairs:[['do karate', 'play karate', 'Karate w tym dziale łączymy z do.'], ['play chess', 'do chess', 'Chess jest grą: play chess.'], ['play the guitar', 'play guitar the', 'The stoi przed nazwą instrumentu.']],
  trick:'Gra lub sport: play. Instrument: play the. Karate i judo: do.',
  checks:[choice('Uzupełnij zwrot.', 'play the',['play','do'], 'Przy instrumencie używamy play the.','I ___ violin.', 'Po polsku: Gram na skrzypcach.'),
    choice('Uzupełnij zwrot.', 'do',['play','play the'],'Mówimy do judo.','We ___ judo.', 'Po polsku: Uprawiamy judo.')],
  tasks:[
    choice('Wybierz słowo.', 'play',['do','does'],'Mówimy play football.','I ___ football.', 'Po polsku: Gram w piłkę.'),
    choice('Wybierz słowo.', 'do',['play','plays'],'Mówimy do karate.','They ___ karate.', 'Po polsku: Oni uprawiają karate.'),
    choice('Wybierz zwrot.', 'play the',['do the','play'],'Przed instrumentem stoi the.','I ___ guitar.', 'Po polsku: Gram na gitarze.'),
    choice('Wybierz zwrot.', 'play',['do','play the'],'Gra w szachy to play chess.','We ___ chess.', 'Po polsku: Gramy w szachy.'),
    choice('Wybierz zwrot.', 'does',['plays','do'],'Do w trzeciej osobie zmienia się na does.','She ___ ballet.', 'Po polsku: Ona tańczy w balecie.'),
    fill('Wpisz do albo play.', 'I [play] tennis.', 'Mówimy play tennis.', 'Po polsku: Gram w tenisa.'),
    fill('Wpisz do albo play.', 'We [do] pottery.', 'Mówimy do pottery.', 'Po polsku: Zajmujemy się garncarstwem.'),
    fill('Wpisz brakujące słowo.', 'They play [the] drums.', 'Przed instrumentem stoi the.', 'Po polsku: Oni grają na perkusji.'),
    fill('Wpisz do albo play.', 'I [do] judo.', 'Mówimy do judo.', 'Po polsku: Uprawiam judo.'),
    choice('Wybierz zwrot.', 'plays the',['does','play'],'She wymaga plays; przy instrumencie używamy the.','She ___ piano.', 'Po polsku: Ona gra na pianinie.'),
  ],
});
const prepositions = grammar({
  slug:'czas-at-in-on', order:210, title:'Określenia czasu: at, in, on',
  key:['At łączymy między innymi z godziną i w brytyjskim angielskim z the weekend.', 'In łączymy z porą dnia, a on z dniem tygodnia i określonym porankiem.'],
  guide:['at nine o’clock · at lunchtime · at the weekend (brytyjski angielski).', 'in the morning / afternoon / evening.', 'on Monday · on Friday morning · on a weekday.'],
  steps:['Sprawdź, czy chodzi o godzinę, porę dnia czy dzień.', 'Wybierz at, in lub on.', 'Przykład: on Monday — w poniedziałek.'],
  pairs:[['at nine', 'on nine', 'Godzinę łączymy z at.'], ['in the morning', 'on the morning', 'Ogólną porę dnia łączymy z in.'], ['on Friday morning', 'in Friday morning', 'Konkretnego dnia używamy on.']],
  trick:'At — godzina, in — pora dnia, on — dzień.',
  checks:[choice('Uzupełnij.', 'on',['at','in'],'Z Tuesday użyj on.','___ Tuesday', 'Po polsku: we wtorek.'),
    choice('Uzupełnij.', 'in',['on','at'],'Z afternoon użyj in.','___ the afternoon', 'Po polsku: po południu.')],
  tasks:[
    choice('Uzupełnij.', 'on',['at','in'],'Z Monday użyj on.','___ Monday', 'Po polsku: w poniedziałek.'),
    choice('Uzupełnij.', 'in',['on','at'],'Z morning użyj in.','___ the morning', 'Po polsku: rano.'),
    choice('Uzupełnij.', 'at',['on','in'],'Godzinę łączymy z at.','___ 9 o’clock', 'Po polsku: o dziewiątej.'),
    choice('Uzupełnij według brytyjskiej wersji języka.', 'at',['in','by'],'W brytyjskim angielskim: at the weekend.','___ the weekend', 'Po polsku: w weekend.'),
    choice('Uzupełnij.', 'on',['in','at'],'Określony poranek: on Friday morning.','___ Friday morning', 'Po polsku: w piątek rano.'),
    fill('Wpisz at, in lub on.', '[on] Wednesday', 'Dzień tygodnia: on.', 'Po polsku: w środę.'),
    fill('Wpisz at, in lub on.', '[at] lunchtime', 'Mówimy at lunchtime.', 'Po polsku: w porze lunchu.'),
    fill('Wpisz at, in lub on.', '[in] the evening', 'Pora dnia: in the evening.', 'Po polsku: wieczorem.'),
    fill('Wpisz at, in lub on.', '[on] a weekday', 'Mówimy on a weekday.', 'Po polsku: w dzień powszedni.'),
    choice('Jaki dzień to Wednesday?', 'środa',['wtorek','czwartek'],'Wednesday to środa.'),
  ],
});
const reading: Topic = {
  ...builtin('b-a5-u1-czytanie', 'ang', 230, 'Czytanie i pisanie: mój ulubiony dzień',
    'Przeczytaj tekst o dniu szkolnym i naucz się opisywać własny dzień.', `
tekst: A school day >> My name is Alex. My favourite day is Friday. I get up at seven and walk to school with my friend. We have English and PE. I like PE because I play basketball with my friends. At lunchtime I eat in the school canteen. In the afternoon I usually do my homework. In the evening I sometimes listen to music.
wybierz: Jaki jest ulubiony dzień Alexa? | *Friday | Monday | Wednesday !! Alex mówi: My favourite day is Friday.
wybierz: O której Alex wstaje? | *at seven | at nine | at six !! Alex pisze: I get up at seven.
wybierz: Jak Alex dociera do szkoły? | *walks | rides a bike | goes by car !! Alex mówi, że idzie pieszo: walk to school.
wybierz: Które lekcje ma Alex? | *English and PE | Maths and Art | Science and Music !! W tekście pojawiają się English i PE.
wybierz: Dlaczego Alex lubi WF? | *plays basketball with friends | plays the guitar | studies Geography !! Alex gra w koszykówkę z przyjaciółmi.
wybierz: Gdzie Alex je lunch? | *in the canteen | in the library | in the gym !! Canteen to stołówka.
wybierz: Co Alex zazwyczaj robi po południu? | *does homework | plays chess | goes to the gym !! Usually do my homework oznacza zazwyczaj odrabiam pracę domową.
wybierz: Co Alex czasami robi wieczorem? | *listens to music | plays tennis | does karate !! Sometimes listen to music to czasami słuchać muzyki.
tekst: koniec
wybierz: Które zdanie opisuje ulubiony dzień? | *My favourite day is Friday. | My favourite day are Friday. | My favourite day do Friday. ?? Po polsku: Moim ulubionym dniem jest piątek. !! Po my favourite day używamy is.
wpisz: Uzupełnij nazwę dnia po angielsku: piątek. >> My favourite day is [Friday]. ?? Po polsku: Moim ulubionym dniem jest piątek. !! Piątek to Friday.
`, [5]),
  unit: ENGLISH5_UNIT1, words: WORDS,
  guide: ['My favourite day is Friday. — Moim ulubionym dniem jest piątek.',
    'I get up at seven. — Wstaję o siódmej.', 'I have English and PE. — Mam angielski i WF.',
    'In the afternoon I play football. — Po południu gram w piłkę.',
    'I usually listen to music in the evening. — Wieczorem zazwyczaj słucham muzyki.'].join('\n'),
  lesson: `# Najważniejsze
Czytając tekst, najpierw poznaj jego ogólny sens, a potem szukaj odpowiedzi na konkretne pytania.
Opisując swój dzień, podaj dzień tygodnia, zajęcia i to, co robisz po szkole.
# Krok po kroku
Zacznij od My favourite day is… i nazwy dnia.
Dodaj zdania o godzinie, lekcjach i czasie wolnym.
Przykład: My favourite day is Monday. I play tennis in the afternoon.
# Tak / nie tak
tak: My favourite day is Friday. | nie: My favourite day are Friday. | bo: Jeden dzień łączy się z is.
tak: I play football. | nie: I plays football. | bo: Po I używamy play.
tak: in the morning | nie: on the morning | bo: Ogólną porę dnia łączymy z in.
# Zapamiętaj
Friday piszemy wielką literą, bo nazwy dni tygodnia w języku angielskim mają wielką literę.
# Sprawdź się
wybierz: Co znaczy „favourite day”? | *ulubiony dzień | ulubiona książka | ulubiony kolor !! Favourite day to ulubiony dzień.
wybierz: Wybierz formę do zdania. >> She ___ tennis. | *plays | play | playing ?? Po polsku: Ona gra w tenisa. !! Po she dodajemy -s.
`,
};
export const ENGLISH5_UNIT1_TOPICS: Topic[] = [
  vocab('przedmioty',110,'Przedmioty szkolne', SUBJECTS,'Poznaj nazwy przedmiotów szkolnych.','History to historia.'),
  vocab('przybory',120,'Przybory i rzeczy szkolne', ITEMS,'Poznaj nazwy przyborów i rzeczy szkolnych.','Ruler to linijka.'),
  vocab('miejsca',130,'Miejsca w szkole', PLACES,'Poznaj nazwy miejsc, które możesz znaleźć w szkole.','Library to biblioteka.'),
  vocab('dzien',140,'Codzienne czynności', ROUTINE,'Poznaj wyrażenia przydatne do opisu dnia.','Get up to wstawać.'),
  affirm, negatives, questions, frequency,
  vocab('hobby',190,'Sport, gry i instrumenty', HOBBIES,'Poznaj zwroty opisujące zainteresowania.','Play tennis to grać w tenisa.'),
  hobbyGrammar,
  vocab('dni',200,'Dni tygodnia i określenia czasu', TIME,'Poznaj dni tygodnia oraz zwroty określające czas.','Monday to poniedziałek.'),
  prepositions,
  vocab('rozmowa',220,'Rozmowa i dane osobowe', PHRASES,'Naucz się pytać o imię, miejsce zamieszkania i inne dane.','Where do you live? znaczy „Gdzie mieszkasz?”.'),
  reading,
];
