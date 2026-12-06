import { BOOKS_UNIT } from '../engine';
import type { Topic } from '../types';
import { builtin } from './util';

/*
 * Lektury (dział „Lektury” w języku polskim). Każda książka to trzy tematy z kolejnymi numerami `order`:
 * bohaterowie, wydarzenia, omówienie. Ściąga i lekcja stoją tutaj, przy temacie — całą książkę widać w jednym miejscu.
 *
 * Zasady pisania:
 * - Fakty sprawdzamy w co najmniej dwóch opracowaniach; pytamy tylko o to, co jest w nich zgodne. Nie cytujemy książki.
 * - Polskie przekłady różnią się imionami (Ernest / Erno Nemeczek, Deżo / Deży Gereb) — w pytaniach używamy nazwisk,
 *   a w lukach przyjmujemy oba warianty.
 * - Pytania są takie jak na kartkówce ze znajomości lektury: kto, gdzie, kiedy, co zrobił, co było wcześniej.
 *   Kolejność wydarzeń ćwiczymy zadaniem „pary” z numerami 1–4 po lewej stronie.
 * - `description` to także podpowiedź w trakcie ćwiczenia, więc nie może zdradzać odpowiedzi z tego tematu.
 * - Lekcja: „## Bohaterowie”, „## Streszczenie” itp. to karty-listy (linie „Hasło: opis”); streszczenie jest numerowane,
 *   a jego hasła tworzą plan wydarzeń na stronie powtórki — hasło ma więc być krótkim tytułem punktu.
 * - Pytania kontrolne lekcji nie mogą powtarzać zadań tematu (test to sprawdza).
 */

/** Nazwa działu — ta sama, po której silnik rozpoznaje lektury (nie trafiają do testu na start). */
export const LEKTURY = BOOKS_UNIT;

function lektura(id: string, order: number, title: string, description: string, grades: number[], dsl: string, guide: string, lesson: string): Topic {
  return { ...builtin(id, 'pl', order, title, description, dsl, grades), unit: LEKTURY, guide: guide.trim(), lesson: lesson.trim() };
}

// ─── Ferenc Molnár, „Chłopcy z Placu Broni” (klasa 5) ─────────────────────────

const CHLOPCY = 'Chłopcy z Placu Broni';

const CHLOPCY_BOHATEROWIE = lektura(
  'b-p5-lek-chlopcy-bohaterowie',
  110,
  `${CHLOPCY}: bohaterowie`,
  'Kto jest kim w powieści Ferenca Molnára. Najpierw ustal, do której grupy należy bohater — do chłopców z Placu Broni czy do Czerwonych Koszul — a potem przypomnij sobie, co zrobił.',
  [5],
  `
wybierz: Kto był przywódcą chłopców z Placu Broni? | *Boka | Gereb | Feri Acz | Czonakosz !! Koledzy wybrali Bokę w głosowaniu, bo był rozważny i sprawiedliwy.
wybierz: Kto był wodzem Czerwonych Koszul podczas walki o Plac Broni? | *Feri Acz | starszy Pastor | Boka | Sebenicz !! Czerwonymi Koszulami dowodził Feri Acz — silny, odważny i honorowy.
wybierz: Kto był jedynym szeregowcem wśród chłopców z Placu Broni? | *Nemeczek | Czele | Kolnay | Barabasz !! Wszyscy pozostali chłopcy byli oficerami, więc Nemeczek musiał słuchać każdego z nich.
wybierz: Który z chłopców zdradził kolegów z Placu Broni? | *Gereb | Nemeczek | Czonakosz | Weiss !! Zdradził Gereb. Nemeczka koledzy tylko niesłusznie posądzili o zdradę.
wybierz: Dlaczego Gereb zdradził kolegów? | *bo zazdrościł Boce i sam chciał dowodzić | bo Czerwone Koszule mu groziły | bo pokłócił się z Nemeczkiem | bo ojciec zabronił mu chodzić na plac !! W wyborach przywódcy Gereb przegrał z Boką. Urażony, przeszedł na stronę Czerwonych Koszul.
wybierz: Kim z zawodu był ojciec Nemeczka? | *krawcem | stolarzem | nauczycielem | lekarzem !! Ojciec Nemeczka był ubogim krawcem.
wybierz: Kim był Jano? | *stróżem, który pilnował składu drewna przy placu | nauczycielem chłopców | wodzem Czerwonych Koszul | sprzedawcą słodyczy !! Jano pilnował składu drewna przy Placu Broni. Mieszkał w budce z psem.
wybierz: Jak wabił się pies stróża? | *Hektor | Reks | Burek | Azor !! Pies stróża wabił się Hektor.
wybierz: Kto był nauczycielem chłopców? | *profesor Rac | Jano | pan Gereb | Feri Acz !! Profesor Rac był surowym nauczycielem. To on rozwiązał Związek Kitowców.
wybierz: Którzy bohaterowie zabrali młodszym chłopcom kulki? | *bracia Pastorowie | Kolnay i Barabasz | Boka i Czonakosz | Weiss i Rychter !! Kulki zabrali bracia Pastorowie z Czerwonych Koszul. Powiedzieli przy tym „einstand”.
sortuj: Do której grupy należeli ci bohaterowie? >> chłopcy z Placu Broni = Boka, Nemeczek, Czonakosz, Czele ; Czerwone Koszule = Feri Acz, Pastorowie, Sebenicz !! Boka, Nemeczek, Czonakosz i Czele bronili placu. Feri Acz, bracia Pastorowie i Sebenicz należeli do Czerwonych Koszul.
pary: Połącz bohatera z tym, kim był. >> Boka = przywódca ; Nemeczek = szeregowiec ; Gereb = zdrajca ; Czonakosz = mistrz gwizdania ; Czele = elegant !! Boka dowodził, Nemeczek był jedynym szeregowcem, Gereb zdradził, Czonakosz najlepiej gwizdał, a Czele lubił się stroić.
wybierz: Jak wyglądał Nemeczek? | *był drobnym, wątłym blondynkiem | był wysoki i barczysty | był najsilniejszy w klasie | był gruby i rumiany !! Nemeczek był najmniejszy i najsłabszy z chłopców — drobny, jasnowłosy.
wybierz: Która cecha najlepiej opisuje Bokę? | *rozwaga | porywczość | zazdrość | lenistwo !! Boka był spokojny i rozważny — najpierw myślał, potem działał.
wybierz: Jaki był Feri Acz? | *silny, odważny i honorowy | słaby i tchórzliwy | chytry i przekupny | leniwy i obojętny !! Feri Acz był groźnym, ale honorowym przeciwnikiem: chciał wygrać tylko w uczciwej walce.
wybierz: Którzy dwaj chłopcy bez przerwy się ze sobą kłócili? | *Kolnay i Barabasz | Boka i Nemeczek | Czele i Weiss | Czonakosz i Rychter !! Kolnay i Barabasz sprzeczali się niemal o wszystko.
wpisz: Wpisz nazwiska przywódców. >> Chłopcami z Placu Broni dowodził [Boka|Janosz Boka], a Czerwonymi Koszulami — Feri [Acz]. !! Boka dowodził chłopcami z Placu Broni, a Feri Acz — Czerwonymi Koszulami.
wybierz: Kogo Feri Acz ukarał kąpielą w stawie za zabranie kulek młodszym? | *braci Pastorów | Gereba | Sebenicza | Nemeczka !! Feri Acz uznał, że okradanie słabszych to wstyd, i kazał braciom Pastorom wejść do stawu.
wybierz: W jaki sposób Boka został przywódcą? | *koledzy wybrali go w głosowaniu | sam ogłosił się wodzem | wyznaczył go profesor Rac | wygrał pojedynek z Gerebem !! Chłopcy głosowali na kartkach. Boka dostał o wiele więcej głosów niż Gereb.
wybierz: Kto był prezesem Związku Kitowców, gdy rozwiązał go profesor Rac? | *Weiss | Boka | Gereb | Czonakosz !! Prezesem był Weiss — dlatego dostał najsurowszą karę.
kliknij: Kliknij nazwiska chłopców z Placu Broni. >> *Boka* Acz *Nemeczek* Pastor *Czonakosz* Sebenicz *Czele* !! Acz, Pastor i Sebenicz to Czerwone Koszule.
wybierz: Co zrobił Nemeczek, gdy ojciec Gereba zapytał, czy jego syn jest zdrajcą? | *zaprzeczył, żeby oszczędzić ojcu zmartwienia | opowiedział o wszystkim | uciekł bez słowa | odesłał go do profesora Raca !! Nemeczek wiedział o zdradzie, ale nie chciał zasmucić ojca Gereba. To pokazuje, jak dobre miał serce.
`,
  `
Dwie grupy: chłopcy z Placu Broni (przywódca: Boka) i Czerwone Koszule z Ogrodu Botanicznego (wódz: Feri Acz).
Nemeczek — najmniejszy z chłopców, jedyny szeregowiec, syn ubogiego krawca. Odważny i wierny.
Gereb — zazdrościł Boce, zdradził kolegów, potem żałował i wrócił.
Czonakosz — siłacz, świetnie gwiżdże. Czele — elegant. Kolnay i Barabasz — ciągle się kłócą. Weiss — prezes Związku Kitowców.
Czerwone Koszule: Feri Acz — honorowy wódz. Bracia Pastorowie — zabrali młodszym kulki. Sebenicz.
Dorośli: stróż Jano z psem Hektorem, profesor Rac (nauczyciel), ojciec Nemeczka (krawiec).
Sposób: najpierw ustal, do której grupy należy bohater, a potem przypomnij sobie, co zrobił.
`,
  `
# Najważniejsze
W powieści walczą ze sobą dwie grupy: chłopcy z Placu Broni i Czerwone Koszule z Ogrodu Botanicznego.
Chłopcami z Placu Broni dowodzi Boka, a Czerwonymi Koszulami — Feri Acz.
Najważniejszym bohaterem jest Nemeczek: najmniejszy z chłopców i jedyny szeregowiec.
## Chłopcy z Placu Broni
Boka: Przywódca. Rozważny, spokojny i sprawiedliwy — dlatego koledzy go wybrali.
Nemeczek: Drobny blondynek, syn ubogiego krawca. Jedyny szeregowiec, a przy tym najodważniejszy i najwierniejszy.
Gereb: Zazdrościł Boce dowództwa i zdradził kolegów. Potem szczerze żałował i wrócił.
Czonakosz: Silny i wesoły, gwiżdże najlepiej ze wszystkich.
Czele: Elegant, zawsze starannie ubrany.
Kolnay i Barabasz: Bez przerwy się ze sobą kłócą.
## Czerwone Koszule i dorośli
Feri Acz: Wódz Czerwonych Koszul. Silny, odważny i honorowy — chce wygrać tylko w uczciwej walce.
Bracia Pastorowie: Silni chłopcy z Czerwonych Koszul. To oni zabrali młodszym kulki.
Jano: Stróż, który pilnuje składu drewna przy placu. Ma psa Hektora.
Profesor Rac: Surowy nauczyciel chłopców.
# Tak / nie tak
tak: Zdrajcą był Gereb. | nie: Zdrajcą był Nemeczek. | bo: Nemeczka koledzy ze Związku Kitowców tylko niesłusznie posądzili o zdradę. Naprawdę zdradził Gereb.
tak: Boka dowodził chłopcami z Placu Broni. | nie: Boka dowodził Czerwonymi Koszulami. | bo: wodzem Czerwonych Koszul był Feri Acz.
tak: Feri Acz był honorowym przeciwnikiem. | nie: Feri Acz był złym charakterem. | bo: nie chciał zdobyć placu przekupstwem, a za odwagę kazał oddać Nemeczkowi honory.
tak: Kulki zabrali bracia Pastorowie. | nie: Kulki zabrał Feri Acz. | bo: Feri Acz zabrał chorągiew. Braci Pastorów za zabranie kulek sam ukarał.
# Zapamiętaj
B jak Boka i B jak Broni — Boka dowodzi chłopcami z Placu Broni.
Nemeczek: najmniejszy wzrostem, największy odwagą.
W różnych wydaniach imiona zapisano trochę inaczej, na przykład Ernest albo Erno Nemeczek. Nazwiska są zawsze te same — na kartkówce pisz nazwiska.
# Sprawdź się
wybierz: Który bohater był przeciwnikiem chłopców z Placu Broni, a mimo to zachowywał się honorowo? | *Feri Acz | Gereb | Czele !! Feri Acz dowodził Czerwonymi Koszulami, ale walczył uczciwie i szanował odwagę przeciwnika.
wybierz: Kto był synem krawca? | *Nemeczek | Boka | Czonakosz !! Ojciec Nemeczka był ubogim krawcem.
wybierz: Do której grupy należeli bracia Pastorowie? | *do Czerwonych Koszul | do chłopców z Placu Broni | do Związku Kitowców !! Bracia Pastorowie byli Czerwonymi Koszulami — to oni zabrali młodszym kulki.
`,
);

const CHLOPCY_WYDARZENIA = lektura(
  'b-p5-lek-chlopcy-wydarzenia',
  111,
  `${CHLOPCY}: wydarzenia`,
  'Co po kolei wydarzyło się w powieści. Przy każdym pytaniu przypomnij sobie, co było wcześniej, a co później, i kto brał w tym udział.',
  [5],
  `
wybierz: Co Feri Acz zabrał chłopcom z Placu Broni? | *chorągiew | kulki | trąbkę | pieczątkę !! Feri Acz zakradł się na plac i zabrał chorągiew. Kulki zabrali wcześniej bracia Pastorowie.
wybierz: Jakie kolory miała chorągiew, którą zabrał Feri Acz? | *czerwony i zielony | biały i czerwony | niebieski i żółty | czarny i biały !! Chorągiew chłopców z Placu Broni była czerwono-zielona.
wybierz: Ile głosów dostał Boka w wyborach przywódcy? | *jedenaście | trzy | siedem | czternaście !! Boka dostał 11 głosów, a Gereb tylko 3.
wpisz: Uzupełnij liczby. >> W wyborach przywódcy Boka dostał [11|jedenaście] głosów, a Gereb — [3|trzy]. !! Głosowało czternastu chłopców: 11 głosów dostał Boka, 3 — Gereb.
wybierz: Kto poszedł z Boką na wyprawę do Ogrodu Botanicznego? | *Nemeczek i Czonakosz | Gereb i Czele | Kolnay i Barabasz | Weiss i Rychter !! Do obozu Czerwonych Koszul zakradli się Boka, Nemeczek i Czonakosz.
wybierz: Co chłopcy zostawili na wyspie w Ogrodzie Botanicznym? | *kartkę z napisem, że byli tu chłopcy z Placu Broni | swoją chorągiew | list z prośbą o pokój | woreczek kulek !! Boka przypiął do drzewa kartkę. Chciał pokazać, że chłopcy z Placu Broni też są odważni.
wybierz: Kogo chłopcy zobaczyli na wyspie wśród Czerwonych Koszul? | *Gereba | Czelego | profesora Raca | stróża Jano !! W ten sposób wyszła na jaw zdrada Gereba.
wybierz: Co przydarzyło się Nemeczkowi podczas wyprawy do Ogrodu Botanicznego? | *wpadł do wody i cały przemókł | zgubił się w ruinach | skręcił nogę | trafił do niewoli !! Nemeczek wpadł do zimnej wody. Od tego zaczęła się jego choroba.
wybierz: Czym zajmował się Związek Kitowców? | *zbieraniem i żuciem kitu | zbieraniem znaczków | pisaniem gazetki | hodowlą rybek !! Chłopcy zbierali kit z okien i żuli go, żeby nie wysechł.
wybierz: Dlaczego Związek Kitowców wpisał nazwisko Nemeczka małymi literami? | *bo niesłusznie uznał go za zdrajcę | bo był najmłodszy | bo nie chciał żuć kitu | bo przegrał wybory !! Nemeczek wybiegł z zebrania, żeby śledzić Gereba. Koledzy nie znali powodu i uznali to za zdradę.
wybierz: Czym Gereb przekupił stróża, żeby ten wypędził chłopców z placu? | *cygarami | słodyczami | kulkami | kitem !! Gereb dał stróżowi cygara i obiecał mu pieniądze.
wybierz: Jak Feri Acz zareagował na wiadomość, że Gereb przekupił stróża? | *oburzył się, bo chciał zdobyć plac w uczciwej walce | ucieszył się z łatwego zwycięstwa | dał Gerebowi nagrodę | kazał przekupić także Bokę !! Feri Acz nie chciał wygrać podstępem. Postanowił zdobyć plac w otwartej bitwie.
wybierz: Dlaczego Czerwone Koszule chciały zdobyć Plac Broni? | *bo nie miały gdzie grać w palanta | bo chciały postawić tam dom | bo zgubiły tam swoją chorągiew | bo kazał im stróż !! Czerwone Koszule nie miały dobrego miejsca do gry w palanta, a Plac Broni świetnie się do tego nadawał.
wybierz: Jak Czerwone Koszule ukarały Nemeczka, gdy znalazły go w swoim obozie? | *bracia Pastorowie wykąpali go w stawie | zamknęły go w ruinach | zabrały mu buty | związały go i odesłały do Boki !! Nemeczek, choć już przeziębiony, zniósł kąpiel w zimnej wodzie bez skargi.
wybierz: Co zrobił Nemeczek, gdy Feri Acz chciał go przyjąć do Czerwonych Koszul? | *odmówił | zgodził się | poprosił o czas do namysłu | uciekł bez słowa !! Nemeczek wolał zimną kąpiel niż zdradę kolegów.
wybierz: Jak Czerwone Koszule pożegnały przemoczonego Nemeczka? | *oddały mu honory | wyśmiały go | obrzuciły go piaskiem | goniły go do bramy !! Feri Acz docenił odwagę małego przeciwnika i kazał oddać mu honory.
wybierz: Jak skończyła się sprawa Gereba? | *przeprosił, a chłopcy przyjęli go z powrotem | został wodzem Czerwonych Koszul | wyjechał z miasta | nigdy więcej nie przyszedł na plac !! Gereb szczerze żałował zdrady. Chłopcy mu wybaczyli, a w bitwie walczył po ich stronie.
wybierz: Kto odwiedził chorego Nemeczka przed bitwą, żeby życzyć mu zdrowia? | *posłowie Czerwonych Koszul | profesor Rac | stróż Jano | ojciec Gereba !! Przeciwnicy tak szanowali odwagę Nemeczka, że przyszli go odwiedzić.
wybierz: Czym walczono w bitwie o Plac Broni? | *bombami z piasku, na włócznie i w zapasach | kamieniami i kijami | pięściami bez żadnych zasad | śnieżkami !! Obie strony ustaliły zasady uczciwej walki: bomby z piasku, zapasy i walka na włócznie.
wybierz: Kto w decydującej chwili bitwy powalił Feriego Acza? | *Nemeczek | Boka | Czonakosz | Gereb !! Chory Nemeczek przybiegł na plac i powalił wodza Czerwonych Koszul. To przesądziło o zwycięstwie.
wybierz: Kto wygrał bitwę o Plac Broni? | *chłopcy z Placu Broni | Czerwone Koszule | nikt, bo bitwę przerwał stróż | nikt, bo był remis !! Chłopcy z Placu Broni obronili swój plac.
wybierz: Na jaki stopień awansował Nemeczek po bitwie? | *kapitana | generała | porucznika | sierżanta !! Jedyny szeregowiec został po bitwie kapitanem.
wybierz: Na co zmarł Nemeczek? | *na zapalenie płuc | od rany odniesionej w bitwie | w wypadku na ulicy | utonął w stawie !! Nemeczek kilka razy przemókł w zimnej wodzie i ciężko się rozchorował.
wybierz: Jak Związek Kitowców przeprosił Nemeczka? | *wpisał jego nazwisko wielkimi literami | wybrał go na prezesa | oddał mu cały kit | kupił mu chorągiew !! Koledzy zrozumieli, że skrzywdzili Nemeczka. Przyszli z przeprosinami, ale było już za późno.
wybierz: Co stało się z Placem Broni na końcu powieści? | *miała na nim stanąć kamienica | zamieniono go w park | przejęły go Czerwone Koszule | chłopcy dostali go na własność !! Boka dowiedział się od stróża, że na placu zacznie się budowa domu.
pary: Ułóż wydarzenia w kolejności: połącz numer z wydarzeniem. >> 1 = bracia Pastorowie zabierają kulki ; 2 = Boka zostaje przywódcą ; 3 = wyprawa do Ogrodu Botanicznego ; 4 = profesor Rac rozwiązuje Związek Kitowców !! Najpierw był „einstand”, potem wybory, wyprawa do obozu wroga i sprawa Związku Kitowców.
pary: Ułóż wydarzenia w kolejności: połącz numer z wydarzeniem. >> 1 = Nemeczek słyszy, jak Gereb przekupuje stróża ; 2 = Pastorowie kąpią Nemeczka w stawie ; 3 = bitwa o Plac Broni ; 4 = Związek Kitowców przeprasza Nemeczka !! Najpierw wychodzi na jaw przekupstwo, potem Nemeczek idzie sam do obozu wroga, a przeprosiny są dopiero po bitwie.
pary: Ułóż wydarzenia w kolejności: połącz numer z wydarzeniem. >> 1 = chłopcy wygrywają bitwę ; 2 = Nemeczek zostaje kapitanem ; 3 = Nemeczek umiera ; 4 = Boka dowiaduje się o budowie kamienicy !! Powieść kończy się smutno: po zwycięstwie umiera Nemeczek, a plac ma zostać zabudowany.
`,
  `
1. Bracia Pastorowie zabierają młodszym kulki („einstand”).
2. Feri Acz zabiera chorągiew. Boka zostaje przywódcą (11 głosów, Gereb 3).
3. Wyprawa do Ogrodu Botanicznego: kartka na wyspie, zdrada Gereba wychodzi na jaw, Nemeczek wpada do wody.
4. Profesor Rac rozwiązuje Związek Kitowców. Nemeczek zostaje wpisany do księgi małymi literami.
5. Gereb przekupuje stróża cygarami. Nemeczek to słyszy.
6. Nemeczek sam w obozie wroga: odmawia zdrady, kąpiel w stawie, honory od Czerwonych Koszul.
7. Gereb przeprasza i wraca do kolegów.
8. Wypowiedzenie wojny i zasady walki: bomby z piasku, zapasy, włócznie.
9. Bitwa: chory Nemeczek powala Feriego Acza. Zwycięstwo chłopców z Placu Broni.
10. Nemeczek zostaje kapitanem. Choroba i śmierć Nemeczka.
11. Na Placu Broni ma stanąć kamienica.
`,
  `
# Najważniejsze
Chłopcy z Placu Broni bronią swojego placu przed Czerwonymi Koszulami, które chcą go zdobyć.
Gereb zdradza kolegów, a mały Nemeczek naraża dla nich zdrowie.
Chłopcy wygrywają bitwę, ale Nemeczek umiera, a na placu ma stanąć kamienica.
## Streszczenie
Einstand: Bracia Pastorowie zabierają Nemeczkowi i jego kolegom kulki. Mówią „einstand” — silniejszy bierze, co chce.
Zabrana chorągiew: Feri Acz zakrada się na Plac Broni i zabiera czerwono-zieloną chorągiew. Chłopcy wybierają przywódcę: Boka dostaje 11 głosów, Gereb 3.
Wyprawa do Ogrodu Botanicznego: Boka, Czonakosz i Nemeczek zostawiają w obozie wroga kartkę, że tu byli. Widzą wśród Czerwonych Koszul Gereba. Nemeczek wpada do wody.
Związek Kitowców: Profesor Rac rozwiązuje związek. Nemeczek wybiega z zebrania śledzić Gereba, więc koledzy wpisują go do księgi małymi literami — jak zdrajcę.
Przekupiony stróż: Gereb daje stróżowi cygara, żeby wypędził chłopców z placu. Nemeczek to słyszy i mówi o wszystkim Boce.
Nemeczek w obozie wroga: Sam staje przed Czerwonymi Koszulami i nie chce do nich przejść. Pastorowie kąpią go w stawie, ale Feri Acz każe oddać mu honory.
Powrót Gereba: Gereb żałuje zdrady i prosi o wybaczenie. Nemeczek nie wydaje go przed jego ojcem. Chłopcy przyjmują Gereba z powrotem.
Wypowiedzenie wojny: Posłowie Czerwonych Koszul ustalają z Boką zasady: bomby z piasku, zapasy i walka na włócznie. Odwiedzają też chorego Nemeczka.
Bitwa o Plac Broni: Część napastników zostaje zamknięta w budce stróża. W decydującej chwili chory Nemeczek powala Feriego Acza. Chłopcy z Placu Broni wygrywają.
Kapitan Nemeczek: Nemeczek awansuje na kapitana, ale jest już ciężko chory. Matka zabiera go do domu.
Śmierć Nemeczka: Związek Kitowców przeprasza i wpisuje jego nazwisko wielkimi literami — za późno. Nemeczek umiera na zapalenie płuc.
Koniec placu: Boka dowiaduje się od stróża, że na Placu Broni stanie kamienica. Plac, o który walczyli, przepada.
# Tak / nie tak
tak: Feriego Acza powalił Nemeczek. | nie: Feriego Acza powalił Boka. | bo: to chory Nemeczek przybiegł na plac w ostatniej chwili i przesądził o zwycięstwie.
tak: Nemeczek zmarł w domu, już po bitwie. | nie: Nemeczek zginął w bitwie. | bo: w bitwie nikt nie zginął. Nemeczek zmarł na zapalenie płuc, bo kilka razy przemókł w zimnej wodzie.
tak: Chłopcy wygrali bitwę, ale stracili plac. | nie: Po bitwie plac został ich na zawsze. | bo: na placu miała stanąć kamienica.
tak: Nemeczka wpisano małymi literami przez pomyłkę. | nie: Nemeczka wpisano małymi literami, bo zdradził. | bo: wyszedł z zebrania, żeby śledzić prawdziwego zdrajcę — Gereba.
# Zapamiętaj
Kolejność w pięciu słowach: chorągiew → wyprawa → zdrada → bitwa → kamienica.
Zimna woda to przyczyna choroby Nemeczka: najpierw wpadł do niej podczas wyprawy, potem wykąpali go Pastorowie.
# Sprawdź się
wybierz: Co wydarzyło się najwcześniej? | *wybory przywódcy | bitwa o Plac Broni | śmierć Nemeczka !! Boka został przywódcą na samym początku — zaraz po tym, jak Feri Acz zabrał chorągiew.
wybierz: Kto powiedział Boce, że Gereb przekupił stróża? | *Nemeczek | Czonakosz | profesor Rac !! Nemeczek podsłuchał rozmowę Gereba ze stróżem i od razu powtórzył ją Boce.
wybierz: Co wydarzyło się na samym końcu? | *Boka dowiaduje się o budowie kamienicy | chłopcy wygrywają bitwę | Gereb wraca do kolegów !! Ostatnia scena to rozmowa Boki ze stróżem na placu.
`,
);

const CHLOPCY_OMOWIENIE = lektura(
  'b-p5-lek-chlopcy-omowienie',
  112,
  `${CHLOPCY}: omówienie`,
  'Najważniejsze informacje o książce: autor, czas i miejsce akcji, ważne pojęcia i to, czego ta historia uczy. Zastanów się, jak zachowali się bohaterowie i dlaczego.',
  [5],
  `
wybierz: Kto napisał „Chłopców z Placu Broni”? | *Ferenc Molnár | Henryk Sienkiewicz | Janusz Korczak | Mark Twain !! Autorem jest Ferenc Molnár.
wpisz: Uzupełnij nazwisko autora. >> „Chłopców z Placu Broni” napisał Ferenc [Molnár|Molnar]. !! Ferenc Molnár — nazwisko piszemy przez „á”, ale na kartkówce liczy się też zapis „Molnar”.
wybierz: Jakiej narodowości był autor powieści? | *Węgrem | Polakiem | Niemcem | Czechem !! Ferenc Molnár był pisarzem węgierskim.
wybierz: W jakim mieście rozgrywa się akcja powieści? | *w Budapeszcie | w Wiedniu | w Pradze | w Warszawie !! Akcja rozgrywa się w Budapeszcie, stolicy Węgier.
wpisz: Wpisz miejsce akcji. >> Miasto: [Budapeszt]. Kraj: [Węgry]. !! Akcja rozgrywa się w Budapeszcie, stolicy Węgier.
wybierz: Kiedy rozgrywa się akcja powieści? | *wiosną 1889 roku | zimą 1889 roku | wiosną 1989 roku | latem 1907 roku !! Akcja trwa niespełna dwa tygodnie w marcu 1889 roku.
wybierz: Gdzie mieli swój obóz chłopcy z Czerwonych Koszul? | *w Ogrodzie Botanicznym | na Placu Broni | w szkole | w składzie drewna !! Czerwone Koszule zbierały się na wyspie w Ogrodzie Botanicznym.
wybierz: Czym był Plac Broni? | *pustym placem przy ulicy Pawła, obok składu drewna | boiskiem przy szkole | rynkiem w środku miasta | wyspą na stawie !! Plac leżał przy ulicy Pawła i sąsiadował ze składem drewna, w którym chłopcy mieli swoje twierdze.
wybierz: Co oznaczało słowo „einstand”? | *silniejszy zabiera słabszemu jego rzeczy | uroczyste powitanie wodza | hasło wartownika | koniec bitwy !! Kto mówił „einstand”, ogłaszał, że zabiera cudzą rzecz, bo jest silniejszy.
wybierz: Czym dla chłopców był Plac Broni? | *małą ojczyzną, której trzeba bronić | zwykłym boiskiem | miejscem do odrabiania lekcji | kryjówką przed rodzicami !! Chłopcy kochali swój plac i bronili go tak, jak broni się ojczyzny.
wybierz: Jakim gatunkiem literackim są „Chłopcy z Placu Broni”? | *powieścią | baśnią | legendą | komiksem !! To powieść: długi utwór pisany prozą, z wieloma bohaterami i wydarzeniami.
wybierz: Kto opowiada o wydarzeniach w powieści? | *narrator, który nie bierze udziału w wydarzeniach | Boka | Nemeczek | profesor Rac !! O wydarzeniach opowiada narrator — nie jest żadnym z bohaterów.
wybierz: Dlaczego tytuł mówi o „chłopcach”, a nie o jednym bohaterze? | *bo bohaterem jest cała grupa chłopców | bo autor nie znał ich imion | bo Nemeczek nie jest ważny | bo to zbiór osobnych opowiadań !! Bohaterem powieści jest cała grupa — to bohater zbiorowy.
wybierz: Które zachowanie pokazuje, że Feri Acz był honorowym przeciwnikiem? | *nie chciał zdobyć placu dzięki przekupstwu | zabrał chłopcom chorągiew | kazał wykąpać Nemeczka | wypowiedział wojnę !! Feri Acz chciał wygrać w uczciwej walce, a nie podstępem.
wybierz: Co w tej powieści jest przykładem zdrady? | *Gereb pomaga wrogom zdobyć plac | Nemeczek wychodzi z zebrania | Boka wygrywa wybory | Feri Acz wypowiada wojnę !! Gereb w tajemnicy pomagał Czerwonym Koszulom przeciwko własnym kolegom.
wybierz: Dlaczego Nemeczka można nazwać bohaterem? | *bo dla wspólnej sprawy narażał zdrowie i nie zdradził | bo był najsilniejszy z chłopców | bo dowodził armią | bo wygrał wybory !! Nemeczek był mały i słaby, ale odwagą i wiernością przewyższał wszystkich.
sortuj: Co powieść pochwala, a co potępia? >> pochwala = odwaga, wierność, honor, przyjaźń ; potępia = zdrada, przekupstwo, okradanie słabszych !! Bohaterowie zdobywają szacunek odwagą, wiernością i honorem. Zdrada, przekupstwo i „einstand” są w powieści czymś wstydliwym.
wybierz: Co łączyło obie walczące grupy? | *obie przestrzegały zasad uczciwej walki | obie przekupiły stróża | obie chciały zniszczyć plac | obie należały do Związku Kitowców !! Przed bitwą przeciwnicy ustalili zasady i się ich trzymali.
wybierz: Czego uczy historia Gereba? | *że błąd można naprawić, gdy szczerze się go żałuje | że zdrajcom nigdy się nie wybacza | że nie warto mieć kolegów | że najważniejsze jest zwycięstwo !! Gereb przeprosił, a koledzy dali mu drugą szansę.
wybierz: Co jest najsmutniejsze w zakończeniu powieści? | *plac, za który Nemeczek oddał życie, i tak przepadł | chłopcy przegrali bitwę | Boka przestał być przywódcą | Gereb znowu zdradził !! Chłopcy obronili plac przed Czerwonymi Koszulami, ale nie mogli obronić go przed dorosłymi, którzy postanowili go zabudować.
`,
  `
Autor: Ferenc Molnár, pisarz węgierski. Gatunek: powieść.
Czas i miejsce akcji: wiosna (marzec) 1889 roku, Budapeszt — stolica Węgier.
Plac Broni: pusty plac przy ulicy Pawła, obok składu drewna. Ogród Botaniczny: obóz Czerwonych Koszul.
Einstand: silniejszy zabiera słabszemu jego rzeczy.
Związek Kitowców: tajny związek chłopców, którzy zbierają i żują kit.
Powieść pochwala odwagę, wierność, honor, przyjaźń i przebaczenie. Potępia zdradę i przekupstwo.
Uwaga: bohaterem jest cała grupa chłopców — to bohater zbiorowy. Plac jest dla nich małą ojczyzną.
`,
  `
# Najważniejsze
„Chłopców z Placu Broni” napisał węgierski pisarz Ferenc Molnár. To powieść.
Akcja rozgrywa się w Budapeszcie, stolicy Węgier, wiosną 1889 roku.
To opowieść o przyjaźni, honorze i odwadze. Plac jest dla chłopców małą ojczyzną.
## Miejsca i pojęcia
Plac Broni: Pusty plac przy ulicy Pawła, obok składu drewna. Chłopcy grają tam w palanta i traktują go jak własne państwo.
Ogród Botaniczny: Tu, na wyspie na stawie, mają obóz Czerwone Koszule.
Einstand: Tak mówi silniejszy, gdy zabiera słabszemu jego rzeczy.
Związek Kitowców: Tajny związek kilku chłopców. Zbierają kit i żują go, żeby nie wysechł.
## Czego uczy ta książka
Odwaga: Nemeczek sam staje przed całym obozem wroga, a potem chory przybiega na bitwę.
Wierność: Nemeczek woli zimną kąpiel niż przejście do przeciwników.
Honor: Feri Acz nie chce zdobyć placu przekupstwem. Obie strony walczą według ustalonych zasad.
Przebaczenie: Chłopcy dają Gerebowi drugą szansę, bo szczerze żałuje.
# Tak / nie tak
tak: Akcja rozgrywa się w Budapeszcie, na Węgrzech. | nie: Akcja rozgrywa się w Polsce. | bo: autor był Węgrem i opisał swoje rodzinne miasto. Imiona takie jak Feri czy Janosz są węgierskie.
tak: Akcja toczy się w 1889 roku. | nie: Akcja toczy się w naszych czasach. | bo: chłopcy bawią się kulkami i grają w palanta, a nie mają telefonów ani komputerów.
tak: To powieść. | nie: To baśń. | bo: nie ma tu czarów ani postaci fantastycznych. Wszystko mogło wydarzyć się naprawdę.
tak: Bohaterem jest cała grupa chłopców. | nie: Bohaterem jest tylko Boka. | bo: tytuł mówi o „chłopcach”. Taki bohater to bohater zbiorowy.
# Zapamiętaj
Trzy fakty na początek każdej kartkówki: Molnár — Budapeszt — 1889.
Plac to mała ojczyzna: chłopcy mają chorągiew, wojsko i przywódcę, jak prawdziwe państwo.
# Sprawdź się
wybierz: Który zestaw informacji o powieści jest poprawny? | *Molnár, Budapeszt, 1889 | Molnár, Warszawa, 1989 | Sienkiewicz, Budapeszt, 1889 !! Autor: Ferenc Molnár. Miejsce akcji: Budapeszt. Czas akcji: 1889 rok.
wybierz: Co to znaczy, że Plac Broni był dla chłopców małą ojczyzną? | *kochali go i byli gotowi go bronić | urodzili się na nim | mieszkali tam z rodzicami !! Chłopcy traktowali plac jak własne państwo: mieli chorągiew, wojsko i przywódcę.
wybierz: Kto w powieści zachował się honorowo, choć był przeciwnikiem? | *Feri Acz | Gereb | stróż !! Feri Acz nie chciał wygrać dzięki przekupstwu i docenił odwagę Nemeczka.
`,
);

const NARNIA = 'Lew, czarownica i stara szafa';

const NARNIA_BOHATEROWIE = lektura(
  'b-p5-lek-narnia-bohaterowie', 120, `${NARNIA}: bohaterowie`,
  'Rozpoznaj postacie po ich decyzjach. Zastanów się, jak jeden czyn może zmienić twoją ocenę bohatera.',
  [5], `
wybierz: Kto z rodzeństwa pierwszy spotkał fauna pod latarnią? | *Łucja | Edmund | Piotr | Zuzanna !! Łucja odkryła przejście w szafie i sama poznała Tumnusa.
wpisz: Jak nazywał się faun, który zaprosił Łucję na herbatę? >> Pan [Tumnus]. !! Tumnus ugościł Łucję i opowiedział jej o życiu w Narnii.
wybierz: Co Tumnus miał zrobić na rozkaz Czarownicy? | *wydać jej napotkanego człowieka | strzec Kamiennego Stołu | odszukać Białego Jelenia !! Tumnus miał zatrzymać człowieka dla Czarownicy. Spotkanie z Łucją zmieniło jego decyzję.
wybierz: Który czyn najlepiej świadczy o odwadze Tumnusa? | *pomaga Łucji wrócić, choć grozi mu kara | zaprasza gościa na herbatę | opowiada o dawnych tańcach !! Faun rozumie ryzyko, a mimo to odprowadza dziewczynkę do latarni.
wybierz: Czego Edmund spodziewał się po wizycie u Czarownicy? | *słodyczy i władzy nad rodzeństwem | pomocy w odnalezieniu profesora | lekarstwa dla Łucji !! Czarownica wykorzystała jego łakomstwo i pragnienie, by być ważniejszym od brata.
wybierz: Jak Edmund zachował się wobec Łucji po ich powrocie z Narnii? | *udał, że oboje wymyślili historię | poprosił Piotra, by uwierzył siostrze | od razu przyznał się do spotkania na saniach !! Edmund sam widział Narnię. Jego słowa sprawiły, że siostrze jeszcze trudniej było przekonać pozostałych.
wybierz: Kto podpowiada starszym dzieciom, żeby potraktowały opowieść Łucji poważnie? | *Profesor | pan Bóbr | Tumnus !! Profesor zna Łucję jako prawdomówną osobę i zachęca Piotra i Zuzannę do namysłu.
pary: Połącz postać z jej rolą. >> Tumnus = przyjaciel Łucji ; Aslan = lew i obrońca Narnii ; Biała Czarownica = władczyni utrzymująca zimę ; pan Bóbr = przewodnik dzieci !! Każde z tych spotkań zmienia drogę rodzeństwa.
wybierz: Kto oferuje dzieciom schronienie i wyjaśnia przepowiednię? | *państwo Bobrowie | Profesor i jego gospodyni | Biała Czarownica i karzeł !! W domu Bobrów dzieci dowiadują się o Aslanie i czterech tronach.
wybierz: Jakiego wyboru dokonał Aslan, gdy Czarownica zażądała życia Edmunda? | *zgodził się umrzeć w jego miejsce | polecił mu opuścić Narnię | oddał Czarownicy tron Piotra !! Aslan sam przyjął karę, która groziła zdrajcy.
wybierz: Który prezent otrzymał Piotr od Świętego Mikołaja? | *miecz i tarczę | łuk i róg | sztylet i lekarstwo !! Piotr korzysta później z miecza, gdy Zuzannie zagraża wilk.
wybierz: Która z sióstr dostała róg do wzywania pomocy? | *Zuzanna | Łucja !! Zuzanna otrzymała także łuk ze strzałami. Dźwięk rogu alarmuje Piotra o niebezpieczeństwie.
wybierz: Który dar umożliwił Łucji ratowanie rannych? | *buteleczka z leczniczym napojem | róg | tarcza !! Kilka kropli napoju pomaga rannemu Edmundowi, a potem także innym poszkodowanym.
wybierz: Które dziecko było nieobecne przy rozdawaniu darów przez Mikołaja? | *Edmund | Piotr | Łucja | Zuzanna !! Edmund wcześniej odłączył się od rodzeństwa i poszedł do Czarownicy.
wpisz: Wpisz imię najstarszego z czworga rodzeństwa. >> [Piotr|Peter] !! Piotr jest najstarszy, po nim są Zuzanna, Edmund i Łucja.
wybierz: Co odróżnia sposób rządzenia Czarownicy od postępowania Aslana? | *Czarownica wymusza posłuszeństwo strachem | Czarownica wybacza przeciwnikom | Aslan zamienia nieposłusznych w kamień !! Kamienne postacie na dziedzińcu jej zamku pokazują, co grozi za sprzeciw.
wybierz: Który bohater na polu bitwy niszczy przedmiot zagrażający innym? | *Edmund | Piotr | Tumnus !! Edmund łamie różdżkę, którą Czarownica zamienia walczących w kamień.
wybierz: Które dwie osoby towarzyszą Aslanowi w drodze na jego ostatnie spotkanie z Czarownicą? | *Łucja i Zuzanna | Piotr i Edmund | pan Bóbr i Profesor !! Siostry idą z lwem część drogi, a później zostają w pobliżu Kamiennego Stołu.
wybierz: Kto przywraca życie zaklętym w kamień mieszkańcom zamku? | *Aslan | Łucja | Święty Mikołaj !! Oddech Aslana zdejmuje czar. Napój Łucji ma inne zastosowanie i leczy rany.
pary: Dopasuj czyn do postaci. >> Łucja = leczy rannych ; Edmund = rozbija różdżkę ; Piotr = rusza na ratunek Zuzannie ; Zuzanna = dmie w róg !! W obliczu zagrożenia każde z rodzeństwa ma inne zadanie.
`, `
Łucja mówi prawdę o szafie mimo kpin. Edmund początkowo ją krzywdzi, lecz po uratowaniu przeprasza i ryzykuje życie, łamiąc różdżkę.
Zuzanna wzywa pomoc rogiem. Piotr przybiega i broni siostry przed wilkiem.
Tumnus ryzykuje karę, by ocalić Łucję. Bobrowie udzielają dzieciom schronienia i pomagają im dotrzeć do Aslana.
Aslan oddaje życie za Edmunda. Biała Czarownica chce utrzymać władzę i zamienia przeciwników w kamień.
`, `
# Najważniejsze
O postaci najwięcej mówi chwila, w której musi wybrać. Tumnus może wykonać rozkaz albo narazić się władczyni, żeby pomóc Łucji.
Piotr, Zuzanna, Edmund i Łucja noszą nazwisko Pevensie. Opisując Edmunda, porównaj jego decyzje przed spotkaniem z Aslanem i po nim.
## Bohaterowie
Łucja: Najmłodsza. Broni prawdy o Narnii. Leczy Edmunda i innych rannych.
Edmund: Daje się skusić Czarownicy. Po uratowaniu prosi rodzeństwo o wybaczenie. W bitwie staje po ich stronie.
Zuzanna: Starsza siostra Łucji. W obliczu niebezpieczeństwa korzysta z rogu, a w trudnej chwili towarzyszy Aslanowi.
Piotr: Najstarszy z rodzeństwa bierze odpowiedzialność za pozostałych. Na dźwięk rogu biegnie ratować Zuzannę.
Tumnus: Faun obiecał służyć Czarownicy. Gdy poznaje Łucję, postanawia ją ocalić i płaci za to wolnością.
Państwo Bobrowie: Przyjmują dzieci, tłumaczą im znaczenie przepowiedni i ruszają z nimi na spotkanie z Aslanem.
Aslan: Potężny lew. Wykorzystuje swoją siłę, żeby ratować innych. Potrafi też przebaczyć.
Biała Czarownica: Utrzymuje w Narnii zimę. Jednych zwabia obietnicami, innych zastrasza swoją różdżką.
## Dary Świętego Mikołaja
Piotr: Miecz i tarcza.
Zuzanna: Łuk, strzały i róg do wzywania pomocy.
Łucja: Sztylet oraz buteleczka z leczniczym napojem.
# Tak / nie tak
tak: Tumnus zmienia decyzję. | nie: Tumnus od początku planuje ratować Łucję. | bo: Przy herbacie wyznaje, jaki rozkaz miał wykonać.
tak: Łucja leczy rany. | nie: Łucja napojem odczarowuje posągi. | bo: Posągi ożywają pod wpływem oddechu Aslana.
tak: Edmund chce zostać księciem. | nie: Edmund idzie do zamku wyłącznie po jedzenie. | bo: Pociąga go również obietnica władzy.
# Zapamiętaj
Podaj cechę i przykład. Po zdaniu „Tumnus jest odważny” dopowiedz, co zrobił dla Łucji i co mu za to groziło.
# Sprawdź się
wybierz: Jaką cechę Łucji widać, gdy pozostali odrzucają jej opowieść? | *prawdomówność | chęć zysku | zazdrość !! Łucja pozostaje przy tym, czego sama doświadczyła.
wybierz: Co łączy Piotra broniącego siostry i Łucję leczącą brata? | *troska o bliskich | pragnienie nagrody | unikanie trudności !! Każde podejmuje inne działanie, lecz oboje odpowiadają na cudze zagrożenie.
`);

const NARNIA_WYDARZENIA = lektura(
  'b-p5-lek-narnia-wydarzenia', 121, `${NARNIA}: streszczenie i plan wydarzeń`,
  'Opowiedz przygodę rodzeństwa od początku do końca. Przy każdym zwrocie akcji przypomnij sobie jego przyczynę.',
  [5], `
wybierz: Dlaczego dzieci wyjeżdżają z Londynu? | *grożą im naloty | Profesor zaprasza je na zawody | szukają zaginionego fauna !! Trwa II wojna światowa. Wiejski dom ma dać rodzeństwu schronienie.
wybierz: Gdzie Łucja odkrywa przejście do innego świata? | *w szafie w domu Profesora | pod mostem w Londynie | za drzwiami zamku !! Między ubraniami Łucja wyczuwa gałęzie i wychodzi do lasu.
wybierz: Jaki znak pomaga Łucji odnaleźć drogę do szafy? | *latarnia w lesie | tama na rzece | Kamienny Stół !! To w pobliżu latarni zaczyna się jej pierwsza wyprawa.
pary: Ułóż początek przygody. Połącz numer z wydarzeniem. >> 1 = wyjazd na wieś ; 2 = spotkanie Łucji z faunem ; 3 = spotkanie Edmunda z Czarownicą ; 4 = wspólne wejście czworga dzieci !! Najpierw Narnię poznaje Łucja, po niej Edmund, a dopiero później cała czwórka wchodzi tam razem.
wybierz: Co zastaje rodzeństwo w domu Tumnusa po wspólnym wejściu do Narnii? | *ślady zniszczenia i wiadomość o aresztowaniu | ucztę z okazji końca zimy | zaproszenie na koronację !! Kara spotkała fauna za pomoc udzieloną człowiekowi.
wybierz: Skąd Edmund wymyka się do zamku Czarownicy? | *z domu Bobrów | z obozu Aslana | z sali tronowej !! Odchodzi, kiedy rodzeństwo gości u Bobrów, i zdradza Czarownicy to, co tam usłyszał.
wybierz: Co podczas wędrówki wskazuje, że czary władczyni słabną? | *topnieje śnieg i budzą się rośliny | zamiera rzeka i zapada noc | z lasu znika latarnia !! Odwilż przerywa nienaturalnie długą zimę.
wybierz: Co dzieje się z Edmundem u Czarownicy? | *staje się jej więźniem | od razu otrzymuje koronę | obejmuje dowództwo nad wilkami !! Obietnica wyniesienia okazuje się przynętą.
wybierz: Jak Edmund odzyskuje wolność? | *uwalniają go wysłannicy Aslana | Czarownica spełnia daną mu obietnicę | sam ucieka do Anglii !! Uratowany chłopiec wraca do rodzeństwa i je przeprasza.
wpisz: Na czym Czarownica zabija Aslana? >> Na Kamiennym [Stole]. !! W tym miejscu Aslan dobrowolnie zajmuje miejsce Edmunda.
wybierz: Co o świcie dzieje się z Kamiennym Stołem? | *pęka | zamienia się w lód | znika pod wodą !! Siostry słyszą huk. Wkrótce widzą przed sobą żywego Aslana.
wybierz: Dokąd Aslan zabiera siostry po swoim powrocie do życia? | *do zamku Czarownicy | do domu Profesora | do domu Bobrów !! Tam przywraca życie zaklętym mieszkańcom Narnii.
pary: Uporządkuj wydarzenia od zdrady do zwycięstwa. >> 1 = odejście Edmunda od Bobrów ; 2 = uratowanie Edmunda ; 3 = ofiara przy Kamiennym Stole ; 4 = przybycie Aslana z odsieczą !! Uwolnienie chłopca nie kończy sporu o karę za zdradę. Aslan musi jeszcze zmierzyć się z żądaniem Czarownicy.
wybierz: Jaki skutek ma zniszczenie różdżki w bitwie? | *Czarownica traci narzędzie do zamieniania walczących w kamień | posągi w zamku natychmiast ożywają same | na polu bitwy pojawia się Mikołaj !! Edmund odbiera jej groźną przewagę i sam zostaje ciężko ranny.
wybierz: Dlaczego na pole bitwy przybywają posiłki z zamku Czarownicy? | *Aslan odczarował więźniów | Edmund otworzył szafę | rodzeństwo wróciło z Anglii z wojskiem !! Uwolnieni mieszkańcy mogą teraz pomóc obrońcom Narnii.
wybierz: Które wydarzenie następuje dopiero po pokonaniu Czarownicy? | *koronacja rodzeństwa | wręczenie rogu przez Mikołaja | ucieczka z domu Bobrów !! Po zwycięstwie czworo dzieci zasiada na tronach w nadmorskim zamku.
wybierz: Co po latach prowadzi dorosłe rodzeństwo w okolice latarni? | *pościg za Białym Jeleniem | wieść o porwaniu Tumnusa | poszukiwanie różdżki !! Podczas polowania dawni przybysze odnajdują drogę do Anglii.
wybierz: W jakim wieku wraca rodzeństwo do domu Profesora? | *w tym samym dziecięcym wieku, w którym weszło do szafy | jako dorośli monarchowie | jako niemowlęta !! W Narnii dorastają, ale w Anglii wracają do chwili swojego zniknięcia.
pary: Połącz miejsce z wydarzeniem. >> las przy latarni = pierwsze spotkanie z Tumnusem ; dom Bobrów = opowieść o przepowiedni ; Kamienny Stół = ofiara Aslana ; nadmorski zamek = koronacja !! Miejsca pomagają odtworzyć kolejne etapy wyprawy.
wybierz: Która kolejność jest właściwa? | *pęknięcie Stołu, uwolnienie posągów, koronacja | uwolnienie posągów, koronacja, pęknięcie Stołu | koronacja, pęknięcie Stołu, uwolnienie posągów !! Dopiero po powrocie do życia lew ożywia posągi. Koronacja następuje po zwycięstwie.
`, `
Podczas wojny Piotr, Zuzanna, Edmund i Łucja trafiają do domu Profesora. Łucja odkrywa w szafie drogę do Narnii, gdzie Biała Czarownica sprowadziła niekończącą się zimę. Gdy cała czwórka przechodzi przez szafę, Edmund zdradza rodzeństwo, skuszony obietnicą władzy.
Wysłannicy Aslana ratują chłopca. Lew dobrowolnie umiera za niego na Kamiennym Stole i o świcie wraca do życia. W bitwie Edmund łamie różdżkę władczyni, a Aslan z uwolnionymi mieszkańcami przychodzi z pomocą. Po zwycięstwie rodzeństwo obejmuje cztery trony. Po latach rządów wraca przez szafę do Anglii, znów jako dzieci.
`, `
# Najważniejsze
Łucja pierwsza opowiada o Narnii. Edmund także tam trafia, ale zaprzecza jej słowom. Kiedy cała czwórka przechodzi przez szafę, każde dziecko musi zdecydować, komu zaufać.
Gdy opowiadasz o Kamiennym Stole, wyjaśnij, dlaczego Aslan tam poszedł i co zmienił jego powrót.
## Streszczenie i plan wydarzeń
Wyjazd z Londynu: Podczas wojny dzieci znajdują schronienie na wsi u Profesora.
Przejście za futrami: Łucja wychodzi z szafy do zimowego lasu. Faun Tumnus pomaga jej bezpiecznie wrócić.
Obietnica na saniach: Edmund spotyka Czarownicę, która częstuje go zaczarowanym ptasim mleczkiem i obiecuje mu władzę.
W domu Bobrów: Cała czwórka trafia do Narnii. Bobrowie opowiadają o Aslanie. Edmund wymyka się do Czarownicy.
Odwilż i ratunek: Podczas wędrówki pozostałych dzieci śnieg zaczyna topnieć. Wysłannicy Aslana odbijają Edmunda, który przeprasza rodzeństwo.
Noc przy Kamiennym Stole: Czarownica żąda kary za zdradę. Aslan dobrowolnie oddaje za chłopca życie. O świcie stół pęka, a lew wraca do życia.
Odczarowanie i bitwa: Aslan ożywia posągi. Edmund łamie różdżkę Czarownicy. Lew przybywa z pomocą, a po zwycięstwie Łucja leczy rannych.
Cztery trony: Piotr, Zuzanna, Edmund i Łucja zostają koronowani w zamku Ker-Paravel i przez lata władają Narnią.
Powrót przez szafę: W pogoni za Białym Jeleniem rodzeństwo odnajduje latarnię. Po drugiej stronie szafy znów są dziećmi.
# Tak / nie tak
tak: Tumnusa zatrzymano przed wizytą całej czwórki w jego grocie. | nie: Dzieci widziały jego aresztowanie. | bo: W grocie zastają już wiadomość o zatrzymaniu.
tak: Aslan ratuje Edmunda, zanim nastąpi koronacja. | nie: Edmund najpierw zostaje królem i sam uchyla wyrok. | bo: Koronacja zamyka walkę o uwolnienie Narnii.
tak: Rodzeństwo dorosło w Narnii. | nie: W Anglii szukano dzieci przez wszystkie te lata. | bo: Czas obu światów płynie inaczej.
# Zapamiętaj
Opowiedz historię, posługując się pięcioma przedmiotami. Zacznij od szafy, potem przypomnij sobie sanie, Kamienny Stół, różdżkę i cztery trony.
# Sprawdź się
wybierz: Czego dowodzą futra, których po latach dotykają władcy w lesie? | *zbliżają się do przejścia między światami | zaczęła się druga zima | Czarownica ukryła tam swój płaszcz !! Droga powrotna prowadzi przez wnętrze szafy.
wybierz: Co wydarzyło się wcześniej niż ucieczka Edmunda z domu Bobrów? | *spotkanie Edmunda z Czarownicą na saniach | pęknięcie Stołu | odczarowanie Tumnusa !! To właśnie wcześniejsze obietnice Czarownicy skłoniły chłopca do odejścia.
`);

const NARNIA_OMOWIENIE = lektura(
  'b-p5-lek-narnia-omowienie', 122, `${NARNIA}: co warto umieć na sprawdzian`,
  'Powtórz wiadomości o autorze, świecie przedstawionym i motywach. Przećwicz uzasadnianie odpowiedzi sceną z lektury.',
  [5], `
wpisz: Uzupełnij nazwisko autora lektury. >> Clive Staples [Lewis]. !! Skrót C.S. oznacza dwa imiona autora.
wybierz: Jak nazywa się cykl, do którego należy powieść? | *Opowieści z Narnii | Opowieści z Olimpu | Kroniki Prydainu !! Narnia to kraina, której dzieje łączą książki cyklu C.S. Lewisa.
wybierz: Które określenie najlepiej opisuje gatunek utworu? | *powieść fantasy | pamiętnik historyczny | komedia sceniczna !! Rozbudowana opowieść prowadzi do wymyślonej krainy, w której magia wpływa na bieg zdarzeń.
wybierz: W jakim okresie historycznym rozpoczyna się akcja w Anglii? | *podczas II wojny światowej | podczas I wojny światowej | w średniowieczu !! Dzieci wyjeżdżają z Londynu, żeby uniknąć niebezpieczeństwa nalotów.
wybierz: Co tworzy realistyczną część świata przedstawionego? | *wyjazd dzieci z zagrożonego miasta | mówiący faun | wyrastające w szafie leśne drzewa !! Ewakuacja londyńskich dzieci ma związek z rzeczywistymi warunkami wojny.
wybierz: Który szczegół najlepiej uzasadnia zaliczenie utworu do fantasy? | *oddech lwa przywraca życie posągom | dzieci mieszkają w starym domu | między braćmi dochodzi do kłótni !! Odczarowanie zaklętych postaci wymaga nadnaturalnej mocy.
wybierz: Kto opowiada o przygodach rodzeństwa? | *narrator mówiący o dzieciach w trzeciej osobie | Łucja w swoim dzienniku | Edmund w liście do Profesora !! Narrator śledzi różne postacie i zna także myśli Edmunda, kiedy chłopiec jest sam.
wybierz: Jaką funkcję w opowieści pełni szafa? | *łączy świat codzienny ze światem fantastycznym | wyznacza miejsce koronacji | przechowuje dary Mikołaja !! Za zwyczajnymi ubraniami znajduje się przejście do Narnii.
wybierz: Dlaczego Czarownica obawia się pojawienia czworga dzieci? | *przepowiednia łączy ich panowanie z końcem jej władzy | dzieci znają drogę do Londynu | Profesor jest ich sprzymierzeńcem !! Cztery trony mają objąć dwaj synowie Adama i dwie córki Ewy.
wybierz: Co w przepowiedni oznaczają określenia „synowie Adama” i „córki Ewy”? | *ludzi | fauny i centaury | mieszkańców zamku zaklętych w kamień !! W wydarzeniach powieści chodzi o dwóch braci i dwie siostry.
wybierz: Która scena najlepiej ilustruje motyw poświęcenia? | *Aslan godzi się ponieść karę za Edmunda | Edmund próbuje zaczarowanych słodyczy | dzieci oglądają dom Profesora !! Aslan zna koszt swojego wyboru i dobrowolnie zgadza się go ponieść dla innej osoby.
wybierz: Co sprawia, że według dawnego prawa Aslan może wrócić do życia? | *niewinny dobrowolnie oddał życie za zdrajcę | rozbito różdżkę przed jego śmiercią | rodzeństwo zdążyło już objąć trony !! Czarownica znała prawo dotyczące zdrady, ale nie rozumiała mocy dobrowolnej ofiary.
wybierz: Co najlepiej uzasadnia zdanie „Edmund się zmienił”? | *najpierw zdradza bliskich dla nagrody, później ryzykuje dla nich życie | raz jedzie saniami, a raz idzie pieszo | najpierw lubi słodycze, potem nosi koronę !! Zestawienie decyzji pokazuje zmianę jego stosunku do innych.
wybierz: Jak można odczytać znaczenie odwilży? | *wraca nadzieja na wolność | zbliża się wyjazd dzieci z Londynu | zapowiada się dłuższe panowanie Czarownicy !! Wraz z nadejściem Aslana słabnie zaklęcie utrzymujące zimę.
wybierz: Jaki szczegół najdobitniej pokazuje brak wolności pod rządami Czarownicy? | *jej przeciwnicy stoją w zamku jako posągi | las rośnie wokół latarni | władcy mieszkają nad morzem !! Zamienianie poddanych w kamień pozwala jej uciszać sprzeciw.
wybierz: Który przykład pasuje do motywu przebaczenia? | *rodzeństwo przyjmuje przeprosiny Edmunda | Zuzanna dostaje łuk | dzieci jadą pociągiem na wieś !! Po uwolnieniu chłopca jego bliscy pozwalają mu odbudować więź.
wybierz: Dlaczego Tumnusa można nazwać przyjacielem Łucji? | *wybiera jej bezpieczeństwo, choć sam naraża się na karę | imponuje jej grą na instrumencie | zna imię władczyni zimy !! Ten przykład pokazuje cenę, jaką faun gotów jest ponieść dla przyjaciółki.
pary: Połącz motyw ze sceną, która go pokazuje. >> pokusa = obietnice dla Edmunda ; poświęcenie = noc przy Kamiennym Stole ; nadzieja = pierwsza odwilż ; odpowiedzialność = pomoc Łucji kolejnym rannym !! Na sprawdzianie po nazwaniu motywu przywołaj wydarzenie, w którym można go dostrzec.
wybierz: Która odpowiedź zawiera i cechę, i dowód z książki? | *Łucja jest troskliwa, bo po bitwie leczy rannych swoim lekarstwem. | Łucja jest najmłodszą z rodzeństwa. | Łucja znajduje szafę w domu Profesora. !! Leczenie rannych pokazuje, w jaki sposób Łucja troszczy się o innych.
wybierz: Co najlepiej wyjaśnia rolę czterech tronów w zakończeniu? | *spełnia się przepowiednia o wspólnych rządach rodzeństwa | każde dziecko zakłada oddzielną Narnię | Profesor po latach odzyskuje zamek !! Koronacja całej czwórki potwierdza koniec panowania Czarownicy.
`, `
Autorem jest Clive Staples Lewis. „Lew, czarownica i stara szafa” należy do cyklu „Opowieści z Narnii”. To powieść fantasy z elementami baśni.
Czas i miejsce akcji: Anglia podczas II wojny światowej oraz Narnia. W Anglii dzieci szukają schronienia na wsi. W Narnii dorastają i obejmują cztery trony.
Przemiana Edmunda: pragnie nagrody, zdradza, żałuje, przeprasza i łamie różdżkę, narażając życie.
Poświęcenie: niewinny Aslan oddaje życie za zdrajcę. Przebaczenie: Edmund może wrócić do rodziny i naprawić wyrządzone zło.
Symbolika: długa zima to obraz zniewolenia. Wiosnę można odczytać jako powrót wolności i nadziei.
`, `
# Najważniejsze
C.S. Lewis zestawia dwa światy. W Anglii dzieci chronią się przed nalotami, a w Narnii spotykają mówiące zwierzęta i stają wobec magicznego prawa.
Kiedy pytanie zaczyna się od „dlaczego” lub „uzasadnij”, nazwij przyczynę albo cechę i poprzyj ją przykładem z książki.
## Przed sprawdzianem
Autor i tytuł: Clive Staples Lewis napisał „Lwa, czarownicę i starą szafę”. To jedna z „Opowieści z Narnii”.
Gatunek: To powieść fantasy. O losach postaci decydują m.in. magiczne prawa Narnii.
Narrator: Opowiada w trzeciej osobie. Może opisać myśli Edmunda nawet wtedy, gdy jego rodzeństwa przy nim nie ma.
Czas i przestrzeń: Dom Profesora znajduje się w wojennej Anglii. W Narnii mijają lata. Po powrocie dzieci zastają ten sam moment, w którym weszły do szafy.
Przepowiednia: Czarownica obawia się utraty władzy, gdy dwaj chłopcy i dwie dziewczynki obejmą cztery trony w Ker-Paravel.
## Pytania otwarte do przećwiczenia
Czy Edmund zasłużył na drugą szansę?: Uważam, że tak. Po uwolnieniu przeprosił rodzeństwo. Podczas bitwy naraził życie, żeby złamać różdżkę i ocalić innych.
Dlaczego Aslan poszedł na Kamienny Stół?: Czarownica żądała życia Edmunda za zdradę. Aslan był niewinny, ale dobrowolnie przyjął karę, aby chłopiec mógł żyć.
Co może oznaczać nadejście wiosny?: Śnieg zaczyna topnieć, kiedy słabną czary władczyni. Budząca się przyroda daje mieszkańcom nadzieję na odzyskanie wolności.
Po czym poznajesz, że to fantasy?: W zwyczajnym domu stoi szafa, za którą istnieje odrębna kraina. W tej krainie zwierzęta mówią, a oddech Aslana potrafi zdjąć zaklęcie.
# Tak / nie tak
tak: Słowa „Edmund jest odważny” wymagają przykładu. | nie: Wystarczy powtórzyć, że był bardzo odważny. | bo: Złamanie różdżki pokazuje, jakie ryzyko podjął dla innych.
tak: Zima może symbolizować ucisk. | nie: Zima oznacza, że wszystkie wydarzenia w obu światach trwają kilka miesięcy. | bo: Pora roku w Narnii zależy od czarów, a czas obu światów płynie inaczej.
tak: Aslan składa ofiarę dobrowolnie. | nie: Lew ponosi karę za własną zdradę. | bo: To Edmund zdradził, a Aslan postanowił go ocalić.
# Zapamiętaj
Zasłoń przykładową odpowiedź. Ułóż dwa własne zdania. W pierwszym odpowiedz na pytanie, w drugim przywołaj scenę, która uzasadnia twoje zdanie.
# Sprawdź się
wybierz: Jaka scena najlepiej uzupełni zdanie „Piotr bierze odpowiedzialność za innych, ponieważ…”? | *słysząc róg Zuzanny, przybiega jej z pomocą | jest najstarszy w rodzinie | pierwszy raz widzi zamek !! Działanie w obronie siostry jest konkretnym dowodem odpowiedzialności.
wybierz: Który fakt z zakończenia pozwala porównać czas obu światów? | *po latach panowania rodzeństwo wraca do Anglii jako dzieci | rodzeństwo ma do dyspozycji cztery trony | na polowaniu pojawia się jeleń !! Wiek bohaterów po obu stronach szafy ujawnia różnicę w upływie czasu.
`);

export const LEKTURY_GRADE5: Topic[] = [
  CHLOPCY_BOHATEROWIE, CHLOPCY_WYDARZENIA, CHLOPCY_OMOWIENIE,
  NARNIA_BOHATEROWIE, NARNIA_WYDARZENIA, NARNIA_OMOWIENIE,
];
