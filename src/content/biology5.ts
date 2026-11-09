import type { Topic } from '../types';
import { builtin } from './util';

export const BIOLOGY_CHAPTER1 = 'Dział 1. Poznajemy biologię';

function topic(slug: string, order: number, title: string, description: string, guide: string[], lesson: string, exercises: string): Topic {
  return {
    ...builtin(`b-bio5-d1-${slug}`, 'bio', order, title, description, exercises, [5]),
    unit: BIOLOGY_CHAPTER1,
    guide: guide.join('\n'),
    lesson: lesson.trim(),
  };
}

const SCIENCE = topic('nauka', 10, 'Czy biologia jest nauką?',
  'Poznaj nauki przyrodnicze i dowiedz się, do kogo zwrócić się z różnymi pytaniami o życie.', [
    'Biologia bada organizmy, ich budowę i funkcjonowanie. Należy do nauk przyrodniczych.',
    'Nauki przyrodnicze: biologia, geografia, chemia, fizyka i astronomia.',
    'Botanika = rośliny. Zoologia = zwierzęta. Mykologia = grzyby. Mikrobiologia = mikroorganizmy.',
    'Anatomia = budowa wewnętrzna. Fizjologia = procesy życiowe. Biochemia = skład chemiczny i przemiany w organizmach.',
    'Genetyka = dziedziczenie i zmienność cech. Ekologia = zależności między organizmami i środowiskiem.',
    'Systematyka = klasyfikowanie i pokrewieństwo. Ewolucjonizm = dzieje i zmiany życia na Ziemi.',
    'Lupa pomaga oglądać małe szczegóły, lornetka — odległe obiekty, taśma — mierzyć, mikroskop — oglądać bardzo małe obiekty.',
  ], `
# Najważniejsze
Biologia jest nauką o życiu. Biolog może badać na przykład budowę liścia, zachowanie wilków albo organizmy żyjące w kropli wody.
Naukowcy korzystają z obserwacji i doświadczeń, wymieniają wyniki i sprawdzają, czy dane wspierają ich wyjaśnienia.
## Co badają nauki przyrodnicze?
Biologia: Żywe organizmy, ich budowę i funkcjonowanie.
Geografia: Ziemię i zróżnicowanie jej środowiska.
Chemia: Substancje, ich właściwości i przemiany.
Fizyka: Zjawiska takie jak ruch, światło czy dźwięk.
Astronomia: Ciała niebieskie i Wszechświat.
## Kto bada jaki organizm?
Botanika: Rośliny.
Zoologia: Zwierzęta.
Mykologia: Grzyby.
Mikrobiologia: Mikroorganizmy, na przykład bakterie.
## O co pyta biolog?
Anatomia: Jak zbudowany jest organizm od wewnątrz?
Fizjologia: Jak przebiegają jego procesy życiowe, na przykład trawienie?
Genetyka: Jak cechy są dziedziczone i dlaczego się różnią?
Ekologia: Jak organizmy wpływają na siebie i zależą od środowiska?
Biochemia: Jakie substancje budują organizm i co się z nimi w nim dzieje?
Systematyka: Jak klasyfikować organizmy i ustalać ich pokrewieństwo?
Ewolucjonizm: Jak powstało i zmieniało się życie na Ziemi?
## Przyrządy w terenie i w pracowni
Lornetka: Oglądanie ptaka z daleka.
Lupa: Oglądanie drobnych żyłek liścia.
Taśma miernicza: Pomiar obwodu pnia.
Mikroskop: Oglądanie komórek skórki cebuli.
# Tak / nie tak
tak: Budowa serca to anatomia. | nie: Budowa serca to fizjologia. | bo: Fizjologia pyta, jak serce działa.
tak: Mykolog bada grzyby. | nie: Mykolog bada wszystkie rośliny. | bo: Roślinami zajmuje się botanika.
# Zapamiętaj
„Jak wygląda w środku?” → anatomia. „Jak działa?” → fizjologia.
# Sprawdź się
wybierz: Kto bada zależność między liczbą kwitnących roślin a obecnością trzmieli? | *ekolog | astronom | anatom !! To zależność między żywymi organizmami w środowisku.
wybierz: Co ułatwia obejrzenie sarny po drugiej stronie łąki? | *lornetka | mikroskop | taśma miernicza !! Lornetka przybliża obraz odległych obiektów.
wybierz: Które pytanie dotyczy anatomii? | *Z jakich części składa się żołądek? | Jak przebiega trawienie? | Jak dziedziczy się kolor oczu? !! Anatomia dotyczy budowy wewnętrznej.
`, `
wybierz: Czym zajmuje się biologia? | *badaniem organizmów i ich życia | opisywaniem wyłącznie pogody | badaniem tylko planet !! Biologia bada życie w wielu postaciach.
wybierz: Co biolog może badać w laboratorium? | *rozwój pleśni | ruch planety wokół Słońca | budowę wulkanu !! Pleśń to grzyb, czyli żywy organizm.
pary: Dopasuj naukę do przedmiotu badań. >> astronomia = planety i gwiazdy ; chemia = właściwości substancji ; biologia = organizmy ; fizyka = ruch i dźwięk !! Wszystkie należą do nauk przyrodniczych.
wpisz: Uzupełnij nazwę nauki. >> Badanie roślin to [botanika]. !! Botanik może badać drzewa, mchy lub trawy.
wybierz: Do kogo zwrócisz się z pytaniem o zachowanie nietoperzy? | *do zoologa | do botanika | do mykologa !! Nietoperze są zwierzętami.
wybierz: Kto bada drożdże jako grzyby? | *mykolog | geograf | astronom !! Drożdże to grzyby. Są też mikroorganizmami, dlatego mogą interesować mikrobiologów.
wpisz: Nazwij naukę o mikroorganizmach. >> Bakterie bada m.in. [mikrobiologia]. !! „Mikro” podpowiada, że chodzi o bardzo małe organizmy.
pary: Dopasuj pytanie do działu biologii. >> budowa płuc = anatomia ; oddychanie organizmu = fizjologia ; dziedziczenie cech = genetyka !! Budowa, działanie i dziedziczenie to trzy różne tematy.
wybierz: Kto porządkuje gatunki w grupy i bada ich pokrewieństwo? | *systematyk | fizjolog | astronom !! Systematyka pomaga klasyfikować organizmy.
wybierz: Co opisuje biochemia? | *skład chemiczny i przemiany w organizmach | dzieje wojen | wyłącznie rozmieszczenie gór !! Biochemik może badać na przykład białka i ich działanie.
wybierz: Który temat pasuje do ewolucjonizmu? | *zmiany organizmów na przestrzeni wielu pokoleń | ustawianie ostrości mikroskopu | codzienny pomiar temperatury w sali !! Ewolucjonizm zajmuje się historią rozwoju życia.
sortuj: Dobierz przyrząd do zadania. >> lupa = szczegóły powierzchni liścia ; taśma miernicza = obwód drzewa ; mikroskop = komórki skórki cebuli !! Przyrząd dobieramy do wielkości obiektu i celu badania.
wybierz: Jak naukowcy mogą sprawdzić, czy opis odkrycia jest wiarygodny? | *porównać dane i powtórzyć badanie | policzyć polubienia wpisu | opierać się tylko na tytule artykułu !! Wynik można ocenić, gdy wiadomo, jak go uzyskano.
wybierz: Co pomaga zdobywać informacje o przyrodzie poza lekcją? | *obserwowanie otoczenia i czytanie atlasu | zgadywanie nazw wszystkich roślin | pomijanie tego, co widać !! Własna obserwacja i sprawdzone opisy się uzupełniają.
wybierz: Badacz opisuje, jak susza wpływa na rośliny łąkowe. Jaki to dział? | *ekologia | anatomia | astronomia !! Susza jest warunkiem środowiska.
pary: Dopasuj badany organizm do dziedziny. >> kos = zoologia ; dąb = botanika ; borowik = mykologia !! Kos to zwierzę, dąb to roślina, a borowik jest grzybem.
# Wariant A
wybierz: Który zestaw zawiera wyłącznie nauki przyrodnicze? | *biologia, fizyka, geografia | historia, fizyka, chemia | filozofia, biologia, astronomia !! Historia i filozofia nie należą do nauk przyrodniczych.
wybierz: Który dział bada, jak krew krąży po ciele? | *fizjologia | anatomia | systematyka !! Pytanie dotyczy przebiegu procesu życiowego.
wpisz: Nazwij dziedzinę badającą dziedziczenie. >> Dziedziczeniem cech zajmuje się [genetyka]. !! Genetyka bada też zmienność cech.
wybierz: Co najlepiej wybrać do pomiaru obwodu grubego pnia? | *taśmę mierniczą | lupę | lornetkę !! Giętka taśma może objąć pień.
# Wariant B
wybierz: Która nauka bada ciała niebieskie? | *astronomia | botanika | ekologia !! Astronomia zajmuje się między innymi gwiazdami i planetami.
wybierz: Jak nazywa się dział badający budowę wnętrza ciała? | *anatomia | fizjologia | ekologia !! Anatomia opisuje budowę, a fizjologia bada funkcjonowanie.
wpisz: Uzupełnij nazwę dziedziny. >> Naukę o grzybach nazywamy [mykologią]. !! Mykologia obejmuje między innymi grzyby kapeluszowe i pleśnie.
wybierz: Kto bada, jak zanieczyszczenie stawu wpływa na żyjące w nim organizmy? | *ekolog | astronom | systematyk !! To zależność między środowiskiem a organizmami.
`);

const METHOD = topic('metoda', 20, 'Na czym polega metoda naukowa?',
  'Naucz się zadawać pytania, planować uczciwe porównanie i wyciągać wniosek z danych.', [
    'Obserwacja: przyglądasz się i zapisujesz, co widzisz lub mierzysz.',
    'Doświadczenie: celowo zmieniasz jeden badany czynnik, a pozostałe warunki utrzymujesz takie same.',
    'Problem badawczy = pytanie. Hipoteza = przypuszczalna odpowiedź, którą można sprawdzić.',
    'Próba badawcza = zmieniony warunek. Próba kontrolna = punkt odniesienia do porównania.',
    'Wynik = co stwierdzono. Wniosek = co wynika z porównania wyników i czy wspierają hipotezę.',
    'Obserwacja → pytanie → hipoteza → plan → wykonanie i zapis wyników → wniosek.',
    'Notatka, rysunek, fotografia, tabela i wykres pomagają udokumentować badanie.',
  ], `
# Najważniejsze
Podczas obserwacji przyglądasz się organizmowi lub zjawisku. W doświadczeniu celowo zmieniasz warunki, aby sprawdzić wpływ wybranego czynnika.
Wynik zapisuje to, co stwierdzono. Wniosek wyjaśnia, co wyniki mówią o pytaniu badawczym.
## Cebula i kolor liści
Obserwacja: Cebula w lodówce wypuszcza blade liście.
Pierwszy pomysł: Może chodzi o niską temperaturę? Porównano dwie temperatury, obie cebule rosły bez światła. Liście były jasne w obu próbach, więc wynik nie wsparł hipotezy o temperaturze.
Drugi pomysł: Może chodzi o światło? Jedna cebula rosła w ciemności, druga w świetle, a pozostałe warunki były podobne. Cebula bez światła miała jaśniejsze liście. Wynik wsparł hipotezę o wpływie światła.
## Próby i powtórzenia
Badawcza: W przykładzie z dżdżownicami to pojemnik z ziemią, liśćmi i dżdżownicami.
Kontrolna: Pojemnik z taką samą ziemią i liśćmi bez dżdżownic. Daje punkt odniesienia.
Powtórzenia: W szkolnym doświadczeniu przygotuj co najmniej trzy powtórzenia, aby ograniczyć wpływ przypadku.
## Dokumentacja
Notatka: Zapisz datę, warunki i to, co widzisz.
Rysunek i fotografia: Pokaż wygląd badanego obiektu lub jego zmiany.
Tabela: Zbierz pomiary z kolejnych dni w jednym miejscu.
Wykres: Pokaż, jak zmieniały się pomiary albo czym różniły się próby.
# Krok po kroku
Zapisz problem badawczy jako pytanie, np. „Czy woda wpływa na wzrost owsa?”.
Postaw hipotezę, np. „Podlewany owies rośnie lepiej”.
Zaplanuj próbę podlewaną i niepodlewaną. Użyj podobnych roślin, zapewnij takie samo światło i temperaturę.
Zapisz wyniki obu prób. Porównaj je i wróć do hipotezy.
# Tak / nie tak
tak: Po tygodniu część roślin zwiędła — to wynik. | nie: To już pełny wniosek o wpływie wody. | bo: Wniosek wymaga porównania obu prób.
tak: Zmieniam tylko ilość światła. | nie: Zmieniam jednocześnie światło i podlewanie. | bo: Przy dwóch zmianach trudno wskazać przyczynę różnicy.
# Zapamiętaj
Pytanie kończy się znakiem zapytania. Hipotezę najłatwiej zapisać jako sprawdzalne zdanie.
# Sprawdź się
wybierz: Ktoś codziennie fotografuje ślimaki w ogrodzie, nie zmieniając ich warunków. Co robi? | *prowadzi obserwację | wykonuje doświadczenie z wodą | formułuje wniosek !! Fotografowanie dokumentuje to, co dzieje się bez ingerencji.
wybierz: W obu doniczkach rośliny urosły po 3 cm. Czym jest ten zapis? | *wynikiem | hipotezą | problemem badawczym !! To informacja uzyskana z pomiaru.
wybierz: Co porównać, aby sprawdzić wpływ dżdżownic na rozkład liści? | *ziemię i liście z dżdżownicami oraz taki sam zestaw bez nich | różne liście w różnych temperaturach | dwie próby z samą wodą !! Różnić ma się wyłącznie obecność dżdżownic.
`, `
wybierz: Które zdanie jest problemem badawczym? | *Czy światło wpływa na kolor liści cebuli? | Cebula bez światła miała blade liście. | Brak światła sprawi, że liście będą jaśniejsze. !! Problem badawczy stawia pytanie, na które szukamy odpowiedzi.
wybierz: Które zdanie jest hipotezą przed badaniem? | *Obecność dżdżownic przyspieszy rozkład liści. | Ile liści się rozłożyło? | W pierwszym pojemniku zostało pięć liści. !! Hipoteza to przewidywana odpowiedź, którą da się sprawdzić.
pary: Połącz pojęcie z rolą. >> problem badawczy = pytanie ; hipoteza = przypuszczalna odpowiedź ; wynik = zapis pomiaru ; wniosek = odpowiedź oparta na wynikach !! Te cztery kroki pełnią inne role.
wybierz: Co odróżnia doświadczenie od samej obserwacji? | *celowa zmiana badanego czynnika | robienie notatek | korzystanie ze zmysłów !! Notować można w obu przypadkach.
wybierz: W przykładzie z liśćmi w jednym pojemniku są dżdżownice, a w drugim ich nie ma. Co tu sprawdzamy? | *wpływ obecności dżdżownic | wpływ ilości światła | wpływ rodzaju gleby !! Gleba i inne warunki powinny być takie same.
wybierz: Po co mieć próbę kontrolną? | *żeby porównać wynik ze zwykłymi warunkami | żeby zmienić drugi czynnik | żeby zastąpić wszystkie pomiary !! Kontrola to punkt odniesienia.
wybierz: Dlaczego warto przygotować kilka powtórzeń? | *jeden nietypowy przypadek mniej wpływa na ocenę wyniku | wtedy można pominąć kontrolę | wtedy hipoteza zawsze się potwierdza !! Więcej powtórzeń ułatwia ocenę, czy wynik się powtarza.
wybierz: Jak porównano temperaturę w doświadczeniu z cebulą? | *obie cebule miały ciemno, lecz rosły w różnych temperaturach | jedna cebula miała i cieplej, i jaśniej | obie cebule stały w tej samej temperaturze !! Ciemność była wspólna dla obu prób.
wybierz: Liście obu cebul badanych w różnych temperaturach były jasne. Co powiesz o hipotezie, że to chłód wywołuje różnicę? | *wynik jej nie potwierdził | wynik ją potwierdził | sam pomiar był hipotezą !! Różna temperatura nie dała przewidywanej różnicy koloru.
wybierz: Gdzie w porównaniu wpływu światła cebula miała intensywniej zielone liście? | *w próbie z dostępem do światła | w próbie trzymanej w ciemności | w obu próbach identycznie !! W skanie jaśniejsze liście miała cebula z ciemnego miejsca.
wybierz: Co najlepiej zebrać w tabeli? | *wysokości roślin z kolejnych dni | przypuszczenie bez danych | wyłącznie tytuł badania !! W tabeli łatwo porównać pomiary z obu prób.
wybierz: Co sprawdzi się do pokazania, jak wysokość roślin zmienia się przez tydzień? | *wykres pomiarów z kolejnych dni | sama nazwa rośliny | lista nazw narzędzi !! Wykres pokazuje zmianę wraz z czasem.
wpisz: Uzupełnij nazwę etapu. >> Podsumowanie tego, co wynika z porównania prób, to [wniosek]. !! Wniosek powinien wynikać z zapisanych wyników.
pary: Dopasuj miejsce zdania w badaniu. >> Czy owies potrzebuje wody? = problem ; Owies podlewany urośnie więcej. = hipoteza ; Po tygodniu niepodlewany owies zwiędł. = wynik !! Najpierw pytamy i przewidujemy, potem zapisujemy zaobserwowany stan.
wybierz: Co można zrobić, gdy wynik nie wspiera hipotezy? | *postawić inne sprawdzalne przypuszczenie i zaplanować kolejne badanie | przepisać dane tak, by pasowały | uznać hipotezę za pewną !! Dane służą do oceny hipotezy, nawet jeśli nas zaskoczą.
wybierz: Jaka notatka najlepiej dokumentuje obserwację ptaka? | *data, miejsce, gatunek lub opis cech i zachowania | samo zdanie „widziałam coś fajnego” | przewidywanie bez żadnego zapisu z terenu !! Konkretne szczegóły pomagają wrócić do obserwacji.
# Wariant A
wybierz: Jak sprawdzić wpływ podlewania na wzrost owsa? | *zmienić podlewanie i zostawić takie samo światło oraz temperaturę | zmienić podlewanie i gatunek | zostawić identyczne podlewanie w obu próbach !! Różnić się ma ilość wody.
wybierz: Co jest wynikiem po tygodniu pomiarów? | *podlewana roślina miała 8 cm, a niepodlewana 3 cm | podlewanie prawdopodobnie przyspieszy wzrost | czy woda wpływa na wzrost? !! Wynik mówi, jakie wartości zmierzono.
wybierz: Dwie cebule mają jednakowe doniczki i wilgotność. Która para pozwoli sprawdzić wpływ światła? | *cebula na świetle i cebula w ciemności przy tej samej temperaturze | dwie cebule na tym samym parapecie | cebula w cieple i świetle oraz cebula w chłodzie i ciemności !! Tylko w pierwszej parze oświetlenie jest jedyną zmienianą rzeczą.
wpisz: Nazwij zestaw służący do porównania. >> Zestaw odniesienia to próba [kontrolna]. !! Porównujesz z nią próbę badawczą.
# Wariant B
wybierz: Który zapis to hipoteza o cebuli? | *Cebula bez światła wypuści jaśniejsze liście. | Czy światło zmienia kolor liści? | Po siedmiu dniach porównano liście. !! Hipoteza przewiduje odpowiedź przed badaniem.
wybierz: W dwóch doniczkach zmieniono naraz światło i temperaturę. Dlaczego wynik trudno wyjaśnić? | *nie wiadomo, który z dwóch czynników odpowiada za różnicę | doniczki muszą stać zawsze na dworze | w doświadczeniu nie wolno mierzyć temperatury !! Dwa zmienne warunki nie pozwalają rozdzielić ich wpływu.
wybierz: W kilku pojemnikach z dżdżownicami ubyło więcej liści niż w takich samych bez nich. Jaki wniosek wspierają dane? | *w tych warunkach dżdżownice przyspieszyły rozkład liści | obecność dżdżownic nie miała żadnego wpływu | pojemniki bez dżdżownic miały więcej światła !! Próby różniły się obecnością dżdżownic, a rozkład był szybszy z nimi.
wpisz: Jak nazwiesz przyglądanie się porostom na pniu bez zmieniania ich warunków? >> To [obserwacja]. !! Badacz ogląda i zapisuje, bez celowej zmiany.
`);

const MICROSCOPE = topic('mikroskop', 30, 'Co można zaobserwować pod mikroskopem?',
  'Rozpoznaj części mikroskopu, przygotuj preparat i ustaw wyraźny obraz.', [
    'Okular i obiektyw powiększają obraz. Źródło światła oświetla preparat.',
    'Stolik podtrzymuje preparat, statyw łączy części, tubus mieści okular, rewolwer pozwala zmienić obiektyw.',
    'Makro = wstępne ustawianie ostrości przy małym powiększeniu. Mikro = precyzyjne ustawianie ostrości.',
    'Preparat cebuli: szkiełko podstawowe → kropla wody → cienka skórka → szkiełko nakrywkowe.',
    'Obserwacja: włącz światło, wybierz najmniejsze powiększenie, połóż preparat, wyostrz obraz. Potem możesz zmienić obiektyw.',
    'Przykłady obserwacji: komórki skórki cebuli i pantofelki w kropli wody ze stawu.',
  ], `
# Najważniejsze
Mikroskop optyczny wykorzystuje światło i pozwala zobaczyć szczegóły zbyt małe dla gołego oka.
Preparat to obiekt lub jego fragment przygotowany do obejrzenia pod mikroskopem.
## Części i ich zadania
Okular: Patrzysz przez niego. Powiększa obraz wytworzony przez obiektyw.
Obiektyw: Znajduje się bliżej preparatu i powiększa jego obraz.
Źródło światła: Oświetla preparat od dołu. W niektórych modelach światło kieruje lusterko.
Stolik: Kładziesz na nim szkiełko z preparatem.
Rewolwer: Obracasz go, aby wybrać inny obiektyw i zmienić powiększenie.
Statyw i tubus: Statyw łączy i podpiera elementy. Tubus to część, w której osadzony jest okular.
Śruby: Makrometryczna wstępnie ustawia ostrość przy małym powiększeniu. Mikrometryczna dopracowuje szczegóły.
## Preparat ze skórki cebuli
Kropla: Nanieś wodę na czyste szkiełko podstawowe.
Skórka: Umieść w kropli cienki, rozłożony fragment skórki cebuli.
Nakrycie: Opuść szkiełko nakrywkowe delikatnie od jednego brzegu, aby ograniczyć pęcherzyki powietrza.
## Co można zobaczyć?
Cebula: W cienkiej skórce widać przylegające do siebie komórki, często podobne do wydłużonych cegiełek.
Woda ze stawu: Mogą być w niej widoczne drobne organizmy, na przykład ruchliwe pantofelki.
# Krok po kroku
Włącz oświetlenie i wybierz obiektyw o najmniejszym powiększeniu.
Połóż preparat na stoliku i przesuń obserwowany fragment na środek pola widzenia.
Ustaw ostrość najpierw śrubą makrometryczną, a potem dokładnie mikrometryczną.
Obejrzyj preparat i zrób podpisany rysunek. W razie potrzeby wybierz większe powiększenie i dopracuj ostrość śrubą mikrometryczną.
# Tak / nie tak
tak: Najpierw używam najmniejszego powiększenia. | nie: Zawsze zaczynam od największego. | bo: Przy małym powiększeniu łatwiej znaleźć obiekt.
tak: Obiektyw zmieniam rewolwerem. | nie: Powiększenie zmieniam śrubą ostrości. | bo: Śruby służą do wyostrzania.
# Zapamiętaj
Okular jest przy oku. Obiektyw jest przy obiekcie. Mikro pomaga dopracować drobne szczegóły.
# Sprawdź się
wybierz: W której kolejności ustawisz ostrość na początku? | *śruba makrometryczna, potem mikrometryczna | rewolwer, potem statyw | najpierw źródło światła, potem okular !! Makro służy do ustawienia zgrubnego, mikro do dokładnego.
wybierz: Co kładziesz na stoliku? | *szkiełko podstawowe z preparatem | rewolwer | źródło światła !! Stolik podtrzymuje preparat.
wybierz: Co może poruszać się w kropli wody ze stawu? | *pantofelek | skórka cebuli | okular !! Pantofelek to drobny organizm, który można zaobserwować w próbce wody.
`, `
wybierz: Do czego służy mikroskop optyczny? | *do oglądania bardzo małych obiektów przy użyciu światła | do zbliżania dalekich gór | do ważenia cebuli !! Mikroskop pozwala zobaczyć szczegóły niewidoczne gołym okiem.
wpisz: Uzupełnij nazwę. >> Część przy oku to [okular]. !! Patrzysz przez okular.
wybierz: Która część znajduje się nad preparatem i powiększa jego obraz? | *obiektyw | statyw | stolik !! Obiektyw tworzy powiększony obraz, który oglądasz przez okular.
pary: Dopasuj część do funkcji. >> stolik = miejsce na preparat ; rewolwer = wybór obiektywu ; statyw = łączenie części ; źródło światła = oświetlanie preparatu !! Każda część ma inne zadanie.
wybierz: Czym w mikroskopie z lusterkiem można skierować światło na preparat? | *lusterkiem | tubusem | szkiełkiem nakrywkowym !! Lusterko pomaga oświetlić preparat światłem z zewnątrz.
wybierz: Czym poprawisz ostrość, gdy już widać ogólny zarys komórek? | *śrubą mikrometryczną | stolikiem jako podstawką | szkiełkiem nakrywkowym !! Śruba mikrometryczna umożliwia małe, precyzyjne zmiany.
wybierz: Co jest preparatem mikroskopowym? | *przygotowana skórka cebuli między szkiełkami | samo puste szkiełko w pudełku | cały mikroskop !! Preparat zawiera obiekt przygotowany do obserwacji.
wybierz: Co położysz w kropli wody podczas przygotowania preparatu z cebuli? | *cienki fragment skórki | całą cebulę | gruby kawałek bez rozłożenia !! Cienka warstwa łatwiej przepuszcza światło.
wybierz: Jak ograniczysz pęcherzyki powietrza pod szkiełkiem? | *opuszczę szkiełko nakrywkowe powoli od jednego brzegu | upuszczę je płasko z góry | dmuchnę mocno w kroplę !! Powolne opuszczanie ułatwia wypieranie powietrza.
wybierz: Gdzie umieścisz obserwowany fragment, aby łatwo go znaleźć? | *na środku pola widzenia przy małym powiększeniu | na brzegu stolika poza wiązką światła | obok mikroskopu !! Wyśrodkowanie pomaga też po zmianie obiektywu.
wybierz: Jak wyglądają komórki w cienkiej skórce cebuli? | *jak przylegające do siebie wydłużone cegiełki | jak osobne ptasie pióra | jak gwiazdy na niebie !! Rysunek ma pokazywać rzeczywisty układ widocznych komórek.
wybierz: Co warto zapisać obok rysunku spod mikroskopu? | *nazwę preparatu i powiększenie | wyłącznie kolor zeszytu | tylko imię kolegi !! Podpis pozwala zrozumieć, czego dotyczy rysunek.
wybierz: Po zmianie na większe powiększenie obraz jest lekko rozmazany. Co pomoże? | *delikatny obrót śruby mikrometrycznej | ponowne nakrycie preparatu | przesunięcie całego mikroskopu !! Przy większym powiększeniu dopracowuj ostrość śrubą mikrometryczną.
wpisz: Nazwij uchwyt obiektywów. >> Obracany uchwyt to [rewolwer]. !! Obrót rewolweru pozwala wybrać obiektyw.
sortuj: Podziel części według ich funkcji. >> powiększają obraz = okular, obiektyw ; podtrzymują elementy = statyw, stolik !! Statyw i stolik pełnią funkcje mechaniczne.
wybierz: Co w przykładzie ze stawem pomaga ograniczyć ruch drobnych organizmów w kropli? | *mały kłaczek waty w kropli | większa kropla bez szkiełka | silne potrząsanie szkiełkiem !! Włókna waty ograniczają przemieszczanie się organizmów i ułatwiają ich oglądanie.
# Wariant A
wybierz: Które dwie części optyczne powiększają obraz? | *okular i obiektyw | stolik i statyw | rewolwer i śruba mikrometryczna !! Obiektyw tworzy powiększony obraz, a okular dodatkowo go powiększa.
wybierz: Co zrobić zaraz przed szukaniem obrazu w okularze? | *wybrać najmniejsze powiększenie i wyśrodkować oświetlony preparat | wybrać największe powiększenie i wyłączyć światło | zdjąć szkiełko ze stolika !! Oświetlony, wyśrodkowany preparat łatwiej znaleźć przy małym powiększeniu.
wpisz: Nazwij górne szkiełko. >> Preparat przykrywa szkiełko [nakrywkowe]. !! Szkiełko podstawowe znajduje się pod preparatem.
wybierz: Co możesz zobaczyć w preparacie z cienkiej skórki cebuli? | *układ komórek skórki | budowę całej cebuli w przekroju | bakterie w każdej komórce skórki !! Preparat zawiera fragment skórki, więc obserwujesz jej komórki.
# Wariant B
wybierz: Która część umożliwia zmianę powiększenia przez wybór innego obiektywu? | *rewolwer | statyw | źródło światła !! Obiektywy są zamocowane w obracanym rewolwerze.
wybierz: Dlaczego używasz cienkiego fragmentu skórki zamiast grubego kawałka cebuli? | *światło łatwiej przechodzi przez cienki preparat | gruby fragment zawsze wygląda tak samo | cienka skórka nie ma komórek !! Przepuszczenie światła ułatwia dostrzeżenie komórek.
wybierz: Jaki zapis najlepiej dokumentuje obraz komórek pod mikroskopem? | *podpisany rysunek zgodny z tym, co widać | ozdobny rysunek całej cebuli | przepisana instrukcja bez obrazu !! Dokumentujemy obserwowany preparat, a nie wymyślony obiekt.
wpisz: Uzupełnij nazwę śruby do wstępnego wyostrzania. >> Przy małym powiększeniu użyj najpierw śruby [makrometrycznej]. !! Do dokładnego wyostrzenia użyj później śruby mikrometrycznej.
`);

const REVIEW = topic('powtorka', 40, 'Powtórka: biolog w terenie i w pracowni',
  'Połącz pojęcia z całego działu i przećwicz najczęstsze pułapki.', [
    'BIOLOGIA bada życie. Botanika — rośliny, zoologia — zwierzęta, mykologia — grzyby, mikrobiologia — mikroorganizmy.',
    'BUDOWA = anatomia, DZIAŁANIE = fizjologia. Dziedziczenie = genetyka. Relacje ze środowiskiem = ekologia.',
    'Biochemia — skład i przemiany chemiczne, systematyka — klasyfikacja i pokrewieństwo, ewolucjonizm — historia i zmiany życia.',
    'OBSERWACJA = patrzę, mierzę i zapisuję. DOŚWIADCZENIE = zmieniam jeden czynnik i porównuję próby.',
    'PROBLEM = pytanie. HIPOTEZA = sprawdzalne przypuszczenie. WYNIK = dane. WNIOSEK = odpowiedź na podstawie danych.',
    'KONTROLA = punkt odniesienia. Reszta warunków taka sama. W szkolnym doświadczeniu zaplanuj co najmniej trzy powtórzenia.',
    'CEBULA: w obu temperaturach bez światła liście były jasne. Przy tej samej temperaturze cebula na świetle miała bardziej zielone liście.',
    'MIKROSKOP: okular i obiektyw powiększają, rewolwer zmienia obiektyw, stolik trzyma preparat.',
    'OSTROŚĆ: zacznij od najmniejszego powiększenia. Najpierw śruba makrometryczna, potem mikrometryczna.',
    'PREPARAT: szkiełko podstawowe, kropla, cienka próbka i szkiełko nakrywkowe. Podpisz rysunek i zapisz powiększenie.',
  ], `
# Najważniejsze
Sprawdź, czy potrafisz wyjaśnić trzy rzeczy własnymi słowami: co bada biolog, jak uczciwie porównać próby i jak znaleźć obraz pod mikroskopem.
## Trzy zadania przed sprawdzianem
Liść z parku: Wybierz drzewo, opisz liść i zrób zdjęcie. Zapisz datę i miejsce. To obserwacja.
Dwie doniczki: Zaproponuj badanie wpływu ilości wody. Ustal, co zmienisz, co utrzymasz i co zmierzysz.
Rysunek z pracowni: Odtwórz drogę od szkiełka z preparatem do ostrego obrazu w okularze. Wyjaśnij rolę oświetlenia i obu śrub.
# Krok po kroku
Przeczytaj zbiorczą ściągę i odpowiedz na fiszki bez patrzenia.
Zrób sprawdzian A. Przy błędzie przeczytaj wyjaśnienie i wróć do tej lekcji.
Później rozwiąż wariant B i sprawdź, które pojęcia umiesz już wyjaśnić samodzielnie.
# Tak / nie tak
tak: „Liście miały 7 cm” to wynik. | nie: Sam pomiar pokazuje przyczynę. | bo: Do wniosku potrzeba porównania prób.
tak: Okular i obiektyw powiększają obraz. | nie: Śruba mikrometryczna zwiększa powiększenie. | bo: Śruba zmienia ostrość.
# Zapamiętaj
Przy każdym doświadczeniu zadaj sobie trzy pytania. Co zmieniam? Co utrzymuję tak samo? Co zapiszę?
# Sprawdź się
wybierz: Dwie cebule różniły się i temperaturą, i ilością światła. Co poprawisz? | *wyrównam jeden warunek i zmienię tylko drugi | zmienię dodatkowo podlewanie | porównam cebule bez zapisania warunków !! Tylko wtedy łatwiej wskazać przyczynę różnicy.
wybierz: Jaki sprzęt pozwala zobaczyć pojedyncze komórki skórki cebuli? | *mikroskop optyczny | taśma miernicza | lornetka !! Mikroskop pozwala powiększyć bardzo mały preparat.
wybierz: Czy zrobienie zdjęcia drzewa bez zmieniania jego warunków jest doświadczeniem? | *Nie, jest sposobem dokumentowania obserwacji. | Tak, bo użyto urządzenia. | Tak, bo zdjęcie pokazuje roślinę. !! Doświadczenie wymaga celowej zmiany badanego czynnika.
`, `
pary: Dopasuj dziedzinę do przykładu. >> budowa nerki = anatomia ; praca nerki = fizjologia ; rozpoznawanie pokrewieństwa gatunków = systematyka !! Zastanów się, jakie pytanie zadaje badacz.
wybierz: Która czynność jest obserwacją? | *liczenie sikor przy karmniku bez zmiany warunków | porównanie karmników z różnym pokarmem | zmiana oświetlenia jednej doniczki !! Przy obserwacji nie wprowadzasz zmiany, której wpływ chcesz zbadać.
wybierz: Co można z góry wpisać do planu doświadczenia? | *problem i hipotezę | wynik pomiaru w następnym tygodniu | potwierdzenie hipotezy !! Wyniki i wniosek powstają po wykonaniu badania.
wybierz: Co zrobić, by móc porównać wysokość roślin po dwóch tygodniach? | *mierzyć obie grupy tą samą metodą w tych samych dniach | zmierzyć tylko większe rośliny | zapamiętać wyłącznie kolor doniczek !! Ta sama metoda daje porównywalne dane.
wybierz: Dwa pojemniki mają tyle samo ziemi i liści, ale jeden zawiera dżdżownice. Który jest badawczy? | *ten z dżdżownicami | ten bez dżdżownic | oba są próbami kontrolnymi !! W opisanym doświadczeniu badany czynnik dodano do próby badawczej.
pary: Połącz etap pracy z narzędziem. >> pobranie kropli = pipeta ; delikatne nakrycie kropli = szkiełko nakrywkowe ; dokładna regulacja ostrości = śruba mikrometryczna !! Każde narzędzie pełni inną funkcję.
wybierz: Jaki przyrząd pomoże przy porównaniu kształtu drobnych żyłek na dwóch liściach? | *lupa | taśma miernicza | lornetka !! Lupa ułatwia oglądanie drobnych cech z bliska.
wybierz: Co odczytasz z tabeli: dzień 7, ciemność — 7 cm, światło — 10 cm? | *różnica długości wynosiła 3 cm | różnica wynosiła 17 cm | próby miały jednakową długość !! 10 cm minus 7 cm to 3 cm. To wynik porównania pomiarów.
wpisz: Uzupełnij opis dziedziny. >> Zachowaniem zwierząt zajmuje się między innymi [zoologia]. !! Zoologia bada zwierzęta.
wybierz: Na czym polega wymiana wiedzy między naukowcami? | *publikują wyniki i opisują sposób ich uzyskania | podają tylko końcową ocenę bez danych | zawsze opierają się na zdaniu jednej osoby !! Dzięki opisowi inni mogą ocenić i powtórzyć badanie.
wybierz: Kiedy możesz przejść na większe powiększenie? | *po odnalezieniu i wyostrzeniu obiektu przy małym powiększeniu | zanim położysz szkiełko | tylko przy wyłączonym świetle !! Najpierw znajdź i wyśrodkuj obiekt.
wybierz: Co w doświadczeniu z cebulą oznacza „pozostałe warunki takie same”? | *porównywalne cebule, wilgotność i temperatura przy badaniu światła | dowolną glebę i temperaturę | brak zapisu warunków !! Wyrównanie innych warunków ułatwia ocenę wpływu światła.
sortuj: Odróżnij dane od pytań. >> wynik = 8 cm, trzy wyrośnięte liście ; problem badawczy = Czy wilgotność zmienia wzrost?, Czy światło wpływa na kolor? !! Dane zapisujemy po badaniu, pytanie formułujemy przed nim.
wybierz: Co zrobisz, jeśli wyniki trzech powtórzeń się różnią? | *zapiszę wszystkie i sprawdzę możliwe przyczyny różnic | usunę najmniej wygodny wynik | wpiszę w każdym tę samą liczbę !! Dokumentacja powinna pokazywać rzeczywiste wyniki.
wybierz: Czy mikroskop sam tworzy preparat? | *Nie, preparat trzeba przygotować i umieścić na stoliku. | Tak, obrót rewolweru tworzy preparat. | Tak, śruba mikrometryczna przygotowuje tkankę. !! Mikroskop służy do oglądania przygotowanej próbki.
wybierz: Co sprawdzi się do rozpoznawania drzewa na podstawie liścia? | *atlas z opisem cech i porównanie z własnym zdjęciem | sam kolor okładki atlasu | pomiar średnicy okularu !! Łączysz obserwację z dostępnym źródłem informacji.
# Wariant A
wybierz: Które pytanie dotyczy botaniki? | *Jak rozwijają się liście klonu? | Jak nietoperz znajduje owady? | Jak powstają gwiazdy? !! Klon jest rośliną.
wybierz: W którym badaniu zmieniasz jeden czynnik? | *dwie podobne rośliny mają różne oświetlenie i takie samo podlewanie | różnią się wodą, gatunkiem i światłem | obie mają identyczne warunki !! Zmieniamy wyłącznie oświetlenie.
wybierz: Pęcherzyki zasłaniają obraz skórki. Co poprawisz przy następnym preparacie? | *wolniej opuszczę szkiełko nakrywkowe, zaczynając od brzegu | zmienię nazwę preparatu | wezmę największy obiektyw bez ustawiania ostrości !! Powolne nakrywanie kropli ogranicza pęcherzyki.
wybierz: Co pomoże zwizualizować wzrost roślin z dwóch prób przez siedem dni? | *wykres z dniami i dwiema seriami pomiarów | zdjęcie pustej doniczki | sam zapis hipotezy !! Wykres pozwala porównać wyniki obu prób w czasie.
# Wariant B
wybierz: Który projekt pozwoli zbadać wpływ temperatury na kolor liści cebuli? | *podobne cebule w dwóch temperaturach i przy takim samym oświetleniu | cebule różniące się światłem, temperaturą i ziemią | cebule w jednej temperaturze i różnym świetle !! Jeśli badamy temperaturę, światło musi być takie samo w obu próbach.
wybierz: Jak podsumujesz pomiary, jeśli w obu próbach wzrost był taki sam? | *w tym badaniu nie uzyskano dowodu na różnicę wzrostu | badany czynnik zawsze hamuje wzrost | hipotezę o różnicy na pewno potwierdzono !! Wniosek musi odzwierciedlać wyniki obu prób.
pary: Połącz część mikroskopu z zadaniem. >> okular = część przy oku ; tubus = obudowa okularu ; śruba mikrometryczna = dokładna ostrość !! Obudowa, element optyczny i regulator ostrości to różne części.
wybierz: Badacz ogląda drobnoustroje z kropli wody i rysuje, co widzi. Który opis jest najlepszy? | *prowadzi i dokumentuje obserwację mikroskopową | bada wpływ temperatury w dwóch próbach | zapisuje wyłącznie hipotezę !! Badacz ogląda próbkę i zapisuje obraz.
`);

export const BIOLOGY_GRADE5: Topic[] = [SCIENCE, METHOD, MICROSCOPE, REVIEW];

export const BIOLOGY_FLASHCARDS: [string, string][] = [
  ['Czym zajmuje się biologia?', 'Bada życie i organizmy, między innymi ich budowę, działanie i relacje ze środowiskiem.'],
  ['Co badają botanika, zoologia, mykologia i mikrobiologia?', 'Po kolei: rośliny, zwierzęta, grzyby i mikroorganizmy.'],
  ['Anatomia czy fizjologia: która pyta „jak działa”?', 'Fizjologia. Anatomia pyta o budowę wewnętrzną.'],
  ['Czym różnią się genetyka i ekologia?', 'Genetyka bada dziedziczenie i zmienność cech. Ekologia bada zależności między organizmami i środowiskiem.'],
  ['Co odróżnia doświadczenie od obserwacji?', 'W doświadczeniu celowo zmieniasz badany czynnik. W obserwacji przyglądasz się i zapisujesz.'],
  ['Czym różnią się problem badawczy i hipoteza?', 'Problem to pytanie, hipoteza to sprawdzalna, przypuszczalna odpowiedź.'],
  ['Po co są próba badawcza i kontrolna?', 'Badawcza sprawdza zmieniony warunek. Kontrolna służy do porównania.'],
  ['Co zmieniasz, gdy badasz wpływ światła na cebulę?', 'Tylko dostęp do światła. Temperatura i podlewanie powinny być takie same.'],
  ['Czym różnią się wynik i wniosek?', 'Wynik mówi, co stwierdzono. Wniosek wyjaśnia, co wynika z porównania wyników.'],
  ['Co pokazało doświadczenie z cebulą na świetle i w ciemności?', 'Przy podobnych pozostałych warunkach liście bez światła były jaśniejsze niż liście na świetle.'],
  ['Jak dokumentować badanie?', 'Notatką, zdjęciem, rysunkiem, tabelą lub wykresem. Zapisuj warunki i to, co naprawdę stwierdzisz.'],
  ['Co powiększa obraz w mikroskopie?', 'Obiektyw i okular. Źródło światła oświetla preparat.'],
  ['Co zmienia rewolwer, a co śruba mikrometryczna?', 'Rewolwer wybiera obiektyw, a śruba mikrometryczna precyzyjnie ustawia ostrość.'],
  ['Od jakiego powiększenia zaczniesz?', 'Od najmniejszego. Łatwiej wtedy znaleźć i wyśrodkować obiekt.'],
  ['W jakiej kolejności użyjesz śrub do wyostrzenia?', 'Najpierw śruba makrometryczna przy małym powiększeniu, potem mikrometryczna.'],
  ['Jak zrobisz preparat z cebuli?', 'Na podstawowe szkiełko daj kroplę wody i cienką skórkę cebuli. Ostrożnie przykryj ją szkiełkiem nakrywkowym.'],
];
