import { openSubjectMore, openTopicMore, openPlan, openParentPlan, openParentStats } from './clear-helpers';
import type { Locator, Page } from '@playwright/test';
import { divisionInputs, divisionLayout } from '../src/longdiv';
import { multiplicationLayout } from '../src/longmul';
import { expect, test } from './fixtures';

const shots = process.env.SHOTS_DIR;

async function snap(page: Page, name: string, fullPage = false) {
  if (shots) await page.screenshot({ path: `${shots}/${test.info().project.name}-${name}.png`, fullPage });
}

async function onboard(page: Page, name: string, grade: number) {
  await page.goto('/');
  await page.getByPlaceholder('Imię').fill(name);
  await page
    .getByRole('group', { name: 'Klasa' })
    .getByRole('button', { name: String(grade), exact: true })
    .click();
  await page.getByRole('button', { name: 'Zaczynamy!' }).click();
  await expect(page.getByText(`Cześć, ${name}!`)).toBeVisible();
}

/** Plansza przedmiotu pokazuje jeden dział naraz — przełącza na wskazany. */
async function openUnit(page: Page, name: string) {
  await page
    .getByRole('group', { name: 'Dział' })
    .getByRole('button', { name: new RegExp(`^${name}`) })
    .click();
  await openSubjectMore(page);
}

/** Panel rodzica: działy na listach tematów są zwinięte — rozwija wskazany. */
async function openFold(scope: Page | Locator, name: string) {
  await scope.locator('.unit-fold > summary', { hasText: name }).first().click();
}

/** Dolne karty ekranu startowego są na telefonie zwinięte — otwiera kartę, jeśli trzeba. */
async function openStartCard(page: Page, title: string) {
  await page
    .getByRole('navigation', { name: 'Menu ucznia' })
    .getByRole('button', { name: title === 'Mini-gry' ? 'Gry' : title === 'Test na start' ? 'Nauka' : 'Postępy', exact: true })
    .click();
  if (!['Mini-gry', 'Test na start'].includes(title)) {
    const goals = page.locator('details.clear-details', { has: page.locator(':scope > summary', { hasText: 'Cele, odznaki i tabliczka mnożenia' }) });
    if ((await goals.count()) && (await goals.getAttribute('open')) === null) await goals.locator(':scope > summary').click();
  }
  const card = page.locator('details.fold', { has: page.getByRole('heading', { name: title, exact: true }) });
  if ((await card.getAttribute('open')) === null) await card.locator('summary').click();
}

async function parentLogin(page: Page) {
  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (let k = 0; k < 2; k++) {
    for (const d of '123456') await page.getByRole('button', { name: d, exact: true }).click();
    await page.getByRole('button', { name: 'Zatwierdź' }).click();
  }
  await expect(page.getByRole('heading', { name: /^Postępy:/ })).toBeVisible();
}

/** Odpowiada na bieżące zadanie „jakkolwiek”. */
async function answerAny(page: Page) {
  if (await page.locator('.practice .opt').count()) {
    await page.locator('.practice .opt:not([disabled])').first().click();
    await openTopicMore(page);
  } else if (await page.locator('.word').count()) {
    await page.locator('.word').first().click();
    await openTopicMore(page);
  } else if (await page.locator('.token').count()) {
    while (await page.locator('.bank .token').count()) {
      await page.locator('.bank .token').first().click();
      await openTopicMore(page);
      await page.locator('.basket').first().click();
      await openTopicMore(page);
      await page.waitForTimeout(60);
    }
  } else if (await page.locator('.gap').count()) {
    const gaps = page.locator('.gap');
    for (let i = 0; i < (await gaps.count()); i++) await gaps.nth(i).fill('7');
  } else if (await page.locator('.match-item').count()) {
    const left = page.locator('.match-col').nth(0).locator('.match-item');
    const right = page.locator('.match-col').nth(1).locator('.match-item');
    for (let i = 0; i < (await left.count()); i++) {
      await left.nth(i).click();
      await right.nth(i).click();
    }
  }
}

/** Sprawdzian / test na start: odpowiada i przechodzi dalej aż do podsumowania. */
async function runExam(page: Page, max = 30) {
  for (let i = 0; i < max; i++) {
    const counter = await page.locator('.pr-top .muted').innerText();
    await answerAny(page);
    await page.getByRole('button', { name: 'Sprawdź', exact: true }).click();
    await expect(page.locator('.pr-foot[role="status"]')).toBeVisible();
    // Ten sam bezpiecznik co w ćwiczeniach: szybki drugi klik nie pomija informacji zwrotnej.
    await page.waitForTimeout(750);
    await page.getByRole('button', { name: /^(Dalej|Zakończ sprawdzian)$/ }).click();
    await page.waitForFunction((c) => !!document.querySelector('.summary') || document.querySelector('.pr-top .muted')?.textContent !== c, counter);
    if (await page.locator('.summary').count()) return;
  }
  throw new Error('Sprawdzian się nie skończył');
}

/** Liczy wyrażenie z ekranu (· : + −), np. „7 · 8 =”. */
function evalText(t: string): number {
  const e = t.replace(/=.*$/, '').replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/\s+/g, '');
  return Function(`return (${e})`)() as number;
}

test('sprawdzian: ocena, lista błędów i poprawa', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  // Karta „Dzielenie pisemne” jest tylko w klasach, które mają słupki (od 4.) — trzecioklasista jej nie widzi.
  await expect(page.locator('.division-card')).toHaveCount(0);
  await page.locator('.subject-big', { hasText: 'Język polski' }).click();
  await openSubjectMore(page);
  await snap(page, 'f01-subject-challenges', true);
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Sprawdzian/ }).click();
  const dlg = page.getByRole('dialog', { name: 'Sprawdzian' });
  await openTopicMore(page);
  await dlg.getByRole('group', { name: 'Liczba pytań' }).getByRole('button', { name: '10', exact: true }).click();
  await snap(page, 'f02-test-setup');
  await dlg.getByRole('button', { name: /Zaczynam sprawdzian/ }).click();
  await expect(page.getByText('Pytanie 1 z 10')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Podpowiedź' })).toHaveCount(0);
  await snap(page, 'f03-test-question');
  await runExam(page);
  await expect(page.locator('.grade-num')).toBeVisible();
  await snap(page, 'f04-test-summary', true);
  if (await page.getByRole('button', { name: 'Popraw błędy' }).count()) {
    await page.getByRole('button', { name: 'Popraw błędy' }).click();
    await expect(page.getByRole('button', { name: 'Sprawdź' })).toBeVisible();
    await answerAny(page);
    await page.getByRole('button', { name: 'Sprawdź' }).click();
    await expect(page.locator('.pr-foot.good, .pr-foot.bad')).toBeVisible();
  }
});

test('dyktando ze ściągą i test na start', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await expect(page.getByRole('heading', { name: 'Cel tygodnia' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Test na start' })).toBeVisible();
  await snap(page, 'f05-home', true);

  await page.locator('.subject-big', { hasText: 'Język polski' }).click();
  await openSubjectMore(page);
  // Plansza pokazuje jeden dział: dyktando jest w „Ortografii”, nie w „Częściach mowy”.
  await expect(page.getByRole('button', { name: /Dyktando: ó, rz, ż, ch, h/ })).toHaveCount(0);
  await openUnit(page, 'Ortografia');
  await page
    .getByRole('button', { name: /Dyktando: ó, rz, ż, ch, h/ })
    .first()
    .click();
  await openTopicMore(page);
  const sheet = page.getByRole('dialog');
  await openTopicMore(page);
  await expect(sheet.getByText('Słuchaj uważnie całego zdania')).toBeVisible();
  await snap(page, 'f06-topic-guide');
  await sheet.getByRole('button', { name: /^Ćwicz/ }).click();
  await expect(page.getByRole('button', { name: /Posłuchaj/ })).toBeVisible();
  // Bez polskiego głosu (przeglądarka testowa) luka pokazuje wyraz z ukrytymi literami.
  await expect(page.locator('.gap').first()).toHaveAttribute('placeholder', /_/);
  await snap(page, 'f07-dictation');
  await page.locator('.gap').first().fill('xyz');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.getByText(/^Poprawnie:/)).toBeVisible();
  await page.getByRole('button', { name: 'Ściąga' }).click();
  await expect(page.getByRole('dialog', { name: /Ściąga:/ })).toBeVisible();
  await snap(page, 'f08-guide-modal');
  await page.getByRole('button', { name: 'Wracam do zadania' }).click();
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  await openStartCard(page, 'Test na start');
  await page.getByRole('button', { name: /^Język polski · \d+ pytań$/ }).click();
  await expect(page.getByText(/^Pytanie 1 z \d+$/)).toBeVisible();
  await runExam(page, 40);
  await expect(page.getByRole('heading', { name: 'Test na start — gotowe!' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Co już umiesz' })).toBeVisible();
  await snap(page, 'f09-diag-summary', true);
});

test('trening bez końca i Błyskawica', async ({ page }) => {
  await page.clock.install();
  await onboard(page, 'Kuba', 3);
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  await openSubjectMore(page);
  await page.getByRole('button', { name: /Trening bez końca i mini-gry/ }).click();
  const row = page.locator('.gen-row', { hasText: 'Tabliczka mnożenia' });
  await snap(page, 'f10-gen-modal');
  await row.getByRole('button', { name: 'Trening' }).click();

  const text = (await page.locator('.fill-text').innerText()).trim();
  await page
    .locator('.gap')
    .first()
    .fill(String(evalText(text)));
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.good')).toBeVisible();
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();

  await openSubjectMore(page);
  await page.getByRole('button', { name: /Trening bez końca i mini-gry/ }).click();
  await page
    .locator('.gen-row', { hasText: 'Tabliczka mnożenia' })
    .getByRole('button', { name: /Błyskawica/ })
    .click();
  await expect(page.getByText('Twój rekord:')).toBeVisible();
  await snap(page, 'f11-sprint-intro');
  await page.getByRole('button', { name: /Start!/ }).click();
  for (let i = 1; i <= 3; i++) {
    const q = (await page.locator('.sprint-q').innerText()).replace('?', '').trim();
    await page.keyboard.type(String(evalText(q)));
    await expect(page.locator('.combo')).toContainText(String(i));
    await page.clock.runFor(300);
  }
  await snap(page, 'f12-sprint-play');
  await page.keyboard.type('1');
  await page.keyboard.press('Enter');
  await expect(page.locator('.sprint-reveal')).toBeVisible();
  await page.clock.runFor(61_000);
  await expect(page.getByRole('heading', { name: /Nowy rekord!|Koniec czasu!/ })).toBeVisible();
  await expect(page.locator('.summary-stats').getByText('3', { exact: true }).first()).toBeVisible();
  await snap(page, 'f13-sprint-done');
});

test('rodzic: plan, raport tygodnia, pomysły na nagrody i wspólny cel', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await parentLogin(page);
  // Wybór ucznia widać także przy jednej osobie — wiadomo, czyje to postępy i gdzie pojawią się kolejne dzieci.
  await expect(page.getByLabel('Uczeń')).toHaveValue(/.+/);
  await expect(page.getByLabel('Uczeń').locator('option')).toHaveText([/Kuba \(klasa 3\)/]);
  await expect(page.getByText('Na liście jest na razie jedna osoba.')).toBeVisible();

  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await expect(page.getByLabel('Uczeń').locator('option')).toHaveText([/Kuba \(klasa 3\)/]);
  await page.getByPlaceholder('np. Sprawdzian z ułamków').fill('Sprawdzian z czasowników');
  const d = new Date();
  d.setDate(d.getDate() + 3);
  await page.getByLabel('Termin (opcjonalnie)').fill(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  await openFold(page, 'Części mowy');
  await page.locator('.check-row', { hasText: 'Czasownik — co robi?' }).locator('input').check();
  await page.locator('.check-row', { hasText: 'Czasownik: przeszły, teraźniejszy, przyszły' }).locator('input').check();
  await page.getByRole('button', { name: 'Zapisz plan (2)' }).click();
  await expect(page.getByText('Zapisano plan: Kuba.')).toBeVisible();
  await snap(page, 'f14-parent-plan', true);

  await page.getByRole('button', { name: 'Postępy' }).click();
  await openParentStats(page);
  await expect(page.getByRole('heading', { name: /^Ten tydzień/ })).toBeVisible();
  await page.getByRole('button', { name: 'Pokaż tekst' }).click();
  await expect(page.getByLabel('Tekst raportu')).toHaveValue(/Raport tygodniowy — Kuba \(klasa 3\)/);
  await snap(page, 'f15-parent-stats', true);

  await page.getByRole('button', { name: 'Nagrody' }).click();
  await page.locator('.idea', { hasText: 'Wybieram obiad na jutro' }).getByRole('button', { name: 'Dodaj' }).click();
  await expect(page.locator('.idea', { hasText: 'Wybieram obiad na jutro' }).getByRole('button', { name: 'Dodano' })).toBeVisible();
  await page.getByPlaceholder('np. Wyjście do kina całą rodziną').fill('Kino całą rodziną');
  await page.getByRole('button', { name: /Rozpocznij wspólny cel/ }).click();
  await expect(page.getByText('Kino całą rodziną')).toBeVisible();
  await snap(page, 'f16-parent-rewards', true);
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);

  await expect(page.locator('details.plan-card > summary', { hasText: 'Sprawdzian z czasowników' })).toBeVisible();
  await expect(page.getByText('termin za 3 dni')).toBeVisible();
  await page.getByRole('navigation', { name: 'Menu ucznia' }).getByRole('button', { name: 'Postępy', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Wspólny cel' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Menu ucznia' }).getByRole('button', { name: 'Dzisiaj', exact: true }).click();
  await openPlan(page);
  await snap(page, 'f17-home-plan', true);

  await openSubjectMore(page);
  await page.getByRole('button', { name: /Sprawdzian próbny/ }).click();
  await expect(page.getByText('Pytanie 1 z 15')).toBeVisible();
  await page.getByRole('button', { name: 'Przerwij sprawdzian' }).click();
  await expect(page.getByRole('heading', { name: 'Język polski' })).toBeVisible();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  await page.getByRole('button', { name: /^Nagrody/ }).click();
  await expect(page.getByText('Zamrożenie serii')).toBeVisible();
  await expect(page.getByText('Wybieram obiad na jutro')).toBeVisible();
  await snap(page, 'f18-rewards', true);
});

test('mini-gry na ekranie startowym: Pary na czas', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await openStartCard(page, 'Mini-gry');
  await expect(page.getByRole('heading', { name: 'Mini-gry' })).toBeVisible();
  await page.getByRole('button', { name: /Pary na czas: Tabliczka mnożenia/ }).click();
  await snap(page, 'f19-pairs-intro');
  await page.getByRole('button', { name: /Start!/ }).click();
  await expect(page.locator('.pair-tile')).toHaveCount(12);
  await snap(page, 'f20-pairs-play');
  const texts = await page.locator('.pair-tile').allInnerTexts();
  for (const t of texts.filter((x) => x.includes('·'))) {
    await page.locator('.pair-tile', { hasText: t }).first().click();
    await openTopicMore(page);
    await page
      .locator('.pair-tile:not(.done)')
      .filter({ hasText: new RegExp(`^${evalText(t)}$`) })
      .first()
      .click();
    await openTopicMore(page);
  }
  await expect(page.getByRole('heading', { name: /Nowy rekord!|Wszystkie pary!/ })).toBeVisible();
  await snap(page, 'f21-pairs-done');
  await page.getByRole('button', { name: 'Wróć do gier' }).click();
  await expect(page.getByRole('heading', { name: 'Gry i treningi' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Menu ucznia' }).getByRole('button', { name: 'Dzisiaj' }).click();
  await openStartCard(page, 'Mini-gry');
  await page.getByRole('button', { name: /Pary na czas: Język polski/ }).click();
  await page.getByRole('button', { name: /Start!/ }).click();
  await expect(page.locator('.pair-tile')).toHaveCount(12);
  await snap(page, 'f22-pairs-polish');
});

test('wybór wyglądu pokazuje podgląd każdego motywu', async ({ page }) => {
  await page.goto('/');
  await page.locator('.onboarding-choice > summary').click();
  await expect(page.locator('.tp')).toHaveCount(6);
  await snap(page, 'f23-onboarding-themes', true);
  await page.getByPlaceholder('Imię').fill('Kuba');
  await page.getByRole('group', { name: 'Klasa' }).getByRole('button', { name: '3', exact: true }).click();
  await page.getByRole('button', { name: 'Zaczynamy!' }).click();
  await page.getByRole('button', { name: 'Wygląd' }).click();
  const dlg = page.getByRole('dialog', { name: 'Wygląd i bohater' });
  await openTopicMore(page);
  await expect(dlg.locator('.tp')).toHaveCount(6);
  await page.waitForTimeout(400);
  await snap(page, 'f24-theme-picker', true);
  // Krój nagłówków każdego motywu musi mieć wszystkie polskie litery — inaczej pojedyncze litery (ą, ć, ę, ń, ś, ź, ż)
  // biorą się z kroju zapasowego i wyglądają cieniej niż reszta wyrazu.
  const missing = await page.evaluate(async () => {
    const letters = 'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ';
    const ctx = document.createElement('canvas').getContext('2d')!;
    const out: string[] = [];
    for (const tp of Array.from(document.querySelectorAll<HTMLElement>('.modal .tp'))) {
      const cs = getComputedStyle(tp);
      const family = cs.getPropertyValue('--font-display').split(',')[0].trim();
      const weight = cs.getPropertyValue('--display-weight').trim() || '700';
      if (!/^['"]/.test(family)) continue;
      await document.fonts.load(`${weight} 40px ${family}`, letters);
      const width = (font: string, ch: string) => ((ctx.font = font), ctx.measureText(ch.repeat(8)).width);
      // Litera, której krój nie ma, rysuje się krojem zapasowym — raz o stałej szerokości, raz szeryfowym.
      // Jeśli szerokość zmienia się razem z krojem zapasowym, to znaczy, że litery w kroju nagłówków nie ma.
      const lacking = [...letters].filter((ch) => width(`${weight} 40px ${family}, monospace`, ch) !== width(`${weight} 40px ${family}, serif`, ch));
      if (lacking.length) out.push(`${tp.dataset.theme}: ${family} bez ${lacking.join('')}`);
      // Kontrola samej metody: greckiej litery te kroje nie mają, więc test musi to zauważyć.
      if (width(`${weight} 40px ${family}, monospace`, 'Ω') === width(`${weight} 40px ${family}, serif`, 'Ω'))
        out.push(`${tp.dataset.theme}: test nie wykrywa brakujących liter`);
    }
    return out;
  });
  expect(missing).toEqual([]);
  // Bohatera dziecko zmienia samo — w tym samym oknie co wygląd, bez zamykania okna.
  await expect(dlg.getByRole('button', { name: 'Bohater: lis', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await dlg.getByRole('button', { name: 'Bohater: pilot', exact: true }).click();
  await expect(dlg.getByRole('button', { name: 'Bohater: pilot', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.topbar .avatar')).toHaveText('👨‍✈️');
  // Płatnych bohaterów tu nie ma — po nich idzie się do sklepu.
  await expect(dlg.getByRole('button', { name: 'Bohater: smok' })).toHaveCount(0);
  await expect(dlg.getByRole('button', { name: 'Więcej bohaterów w sklepie' })).toBeVisible();
  await dlg.getByRole('button', { name: /Pixel Quest/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'pixel');
  // Nowe motywy: Kosmos (mapa-galaktyka) i Wyścigi (trasa z bolidem).
  await page.getByRole('button', { name: 'Wygląd' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /Kosmos/ })
    .click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'kosmos');
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  await expect(page.getByRole('heading', { name: 'Galaktyka: Matematyka' })).toBeVisible();
  await page.getByRole('button', { name: 'Wygląd' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /Wyścigi/ })
    .click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'wyscigi');
  await expect(page.getByRole('heading', { name: 'Trasa: Matematyka' })).toBeVisible();
});

test('moje błędy i mapa tabliczki mnożenia', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await expect(page.getByText('Brak błędów do poprawy — super!')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Tabliczka mnożenia' })).toBeVisible();

  // Mapa tabliczki: dwie dobre odpowiedzi i jedna zła
  await openStartCard(page, 'Tabliczka mnożenia');
  await page.getByRole('button', { name: 'Zobacz mapę i ćwicz' }).click();
  await expect(page.getByRole('heading', { name: 'Tabliczka mnożenia' })).toBeVisible();
  await page.getByRole('button', { name: /Ćwicz najsłabsze/ }).click();
  for (let i = 0; i < 3; i++) {
    const text = (await page.locator('.fill-text').innerText()).trim();
    await page
      .locator('.gap')
      .first()
      .fill(i < 2 ? String(evalText(text)) : '1');
    await page.getByRole('button', { name: 'Sprawdź' }).click();
    await expect(page.locator(i < 2 ? '.pr-foot.good' : '.pr-foot.bad')).toBeVisible();
    await page.waitForTimeout(750);
    if (i < 2) await page.getByRole('button', { name: /^(Dalej|Zakończ)$/ }).click();
  }
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();
  await expect(page.getByRole('heading', { name: 'Tabliczka mnożenia' })).toBeVisible();
  await expect(page.locator('.times-page .tg-cell.weak')).not.toHaveCount(0);
  await expect(page.locator('.times-page .tg-cell.learning')).not.toHaveCount(0);
  await snap(page, 'f25-times-map', true);
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  // Błąd w temacie → „Moje błędy”
  await page.locator('.subject-big', { hasText: 'Język polski' }).click();
  await openSubjectMore(page);
  await page
    .getByRole('button', { name: /Rzeczownik — kto\? co\?/ })
    .first()
    .click();
  await openTopicMore(page);
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  for (let i = 0; i < 12; i++) {
    if (await page.locator('.gap').count()) {
      for (const g of await page.locator('.gap').all()) await g.fill('xyz');
    } else if (await page.locator('.practice .opt').count()) {
      // ostatnia z odpowiedzi — przeważnie zła
      await page.locator('.practice .opt').last().click();
    } else {
      await answerAny(page);
    }
    await page.getByRole('button', { name: 'Sprawdź' }).click();
    await expect(page.locator('.pr-foot.good, .pr-foot.bad')).toBeVisible();
    if (await page.locator('.pr-foot.bad').count()) break;
    await page.waitForTimeout(750);
    await page.getByRole('button', { name: /^(Dalej|Zakończ)$/ }).click();
  }
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  await expect(page.getByRole('button', { name: /Popraw moje błędy \(1\)/ })).toBeVisible();
  await snap(page, 'f26-home-mistakes', true);
  await page.getByRole('button', { name: /Popraw moje błędy/ }).click();
  await expect(page.locator('.pr-topic')).toContainText('Rzeczownik');
  await expect(page.getByText('1 / 1')).toBeVisible();
});

test('czytanie ze zrozumieniem: tekst nad pytaniami', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await page.locator('.subject-big', { hasText: 'Język polski' }).click();
  await openSubjectMore(page);
  await openUnit(page, 'Czytanie');
  await page
    .getByRole('button', { name: /Czytanie ze zrozumieniem/ })
    .first()
    .click();
  await openTopicMore(page);
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  await expect(page.locator('details.passage[open]')).toBeVisible();
  await expect(page.locator('.passage-title')).toHaveText(/Nowy kolega|Jeż w ogrodzie/);
  await snap(page, 'f27-reading', true);
  await answerAny(page);
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await page.waitForTimeout(750);
  await page.getByRole('button', { name: /^(Dalej|Zakończ)$/ }).click();
  // przy kolejnym pytaniu do tego samego tekstu tekst jest zwinięty, ale można go rozwinąć
  await expect(page.locator('details.passage:not([open])')).toBeVisible();
  await page.locator('.passage summary').click();
  await expect(page.locator('details.passage[open]')).toBeVisible();
});

test('plan ze zdjęcia zakresu (przez czat z Claude)', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await parentLogin(page);
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await expect(page.getByRole('heading', { name: /Sprawdzian w szkole\? Zrób zdjęcie zakresu/ })).toBeVisible();
  await snap(page, 'f28-plan-photo', true);
  await page
    .getByLabel('Odpowiedź Claude z planem')
    .fill(
      [
        'PLAN: Sprawdzian: części mowy',
        'ZAKRES: rzeczownik, czasownik i przysłówek',
        'ISTNIEJĄCE: b-rzeczownik, b-czasownik',
        'TYTUŁ: Przysłówek',
        'ZASADA: Przysłówek odpowiada na pytanie: jak?',
        'ŚCIĄGA:',
        'Przysłówek mówi, jak ktoś coś robi: szybko, cicho.',
        '```',
        'wybierz: Które słowo jest przysłówkiem? | *szybko | szybki | szybkość',
        'wybierz: Jaką częścią mowy jest wyróżnione słowo? >> Pies biegnie {szybko}. | *przysłówek | przymiotnik | czasownik',
        '```',
      ].join('\n'),
    );
  await page.getByRole('button', { name: 'Dalej: sprawdź plan' }).click();
  await expect(page.getByLabel('Nazwa planu')).toHaveValue('Sprawdzian: części mowy');
  await expect(page.locator('.plan-review .pill.good')).toHaveCount(2);
  await expect(page.getByText(/Nowy temat: Przysłówek/)).toBeVisible();
  const d = new Date();
  d.setDate(d.getDate() + 2);
  await page
    .getByLabel('Data sprawdzianu w planie')
    .fill(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  await snap(page, 'f29-plan-review', true);
  await page.getByRole('button', { name: 'Zapisz plan' }).click();
  await expect(page.getByText(/gotowy: 3 tematy/)).toBeVisible();
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);
  await expect(page.locator('details.plan-card > summary', { hasText: 'Sprawdzian: części mowy' })).toBeVisible();
  await expect(page.locator('.plan-topic', { hasText: 'Przysłówek' })).toBeVisible();
  await expect(page.getByText('termin za 2 dni')).toBeVisible();
  await snap(page, 'f30-home-plan-photo', true);
});

test('angielski: słówka z wymową, podpowiedź z tłumaczeniem, klawisz apostrofu', async ({ page }) => {
  await onboard(page, 'Zosia', 5);
  await page.locator('.subject-big', { hasText: 'Angielski' }).click();
  await openSubjectMore(page);
  await expect(page.getByRole('heading', { name: 'Angielski' })).toBeVisible();
  await snap(page, 'f30-english-subject', true);

  await page
    .getByRole('button', { name: /To be: am, is, are/ })
    .first()
    .click();
  await openTopicMore(page);
  const dlg = page.getByRole('dialog');
  await openTopicMore(page);
  // Ściągi w dwóch językach nie czytamy jednym głosem; słówka rozwija się stuknięciem.
  await dlg.locator('.words-details summary').click();
  await expect(dlg.locator('.words-details[open]')).toBeVisible();
  await expect(dlg.locator('.word-list li').first()).toContainText("I'm");
  await expect(dlg.getByRole('button', { name: 'Przeczytaj ściągę na głos' })).toHaveCount(0);
  await expect(dlg.getByRole('button', { name: "Posłuchaj: I'm", exact: true })).toBeVisible();
  await snap(page, 'f31-english-topic-words', true);
  await dlg.getByRole('button', { name: /ukryj tłumaczenia/ }).click();
  await expect(dlg.locator('.word-pl')).toHaveCount(0);
  await dlg.locator('.word-reveal').first().click();
  await openTopicMore(page);
  await expect(dlg.locator('.word-pl')).toHaveCount(1);
  await dlg.getByRole('button', { name: /^Ćwicz/ }).click();

  let sawTranslation = false;
  let sawApostrophe = false;
  let sawGuideWords = false;
  for (let i = 0; i < 14 && !(sawTranslation && sawApostrophe && sawGuideWords); i++) {
    await expect(page.getByRole('button', { name: 'Sprawdź' })).toBeVisible();
    await page.getByRole('button', { name: 'Podpowiedź' }).click();
    await expect(page.locator('.hint-box')).toBeVisible();
    if (await page.locator('.hint-main').count()) {
      await expect(page.locator('.hint-main')).toContainText('Po polsku:');
      if (!sawTranslation) await snap(page, 'f32-english-hint', true);
      sawTranslation = true;
    }
    if (await page.locator('.gap').count()) {
      // Po angielsku zamiast polskich liter jest klawisz apostrofu.
      await expect(page.getByRole('button', { name: 'Wstaw ą' })).toHaveCount(0);
      await page.locator('.gap').first().click();
      await openTopicMore(page);
      await page.getByRole('button', { name: 'Wstaw apostrof' }).click();
      await expect(page.locator('.gap').first()).toHaveValue("'");
      if (!sawApostrophe) await snap(page, 'f33-english-apostrophe', true);
      sawApostrophe = true;
    }
    await answerAny(page);
    await page.getByRole('button', { name: 'Sprawdź' }).click();
    await page.waitForTimeout(750);
    if (!sawGuideWords && (await page.getByRole('button', { name: 'Ściąga' }).count())) {
      await page.getByRole('button', { name: 'Ściąga' }).click();
      const guide = page.getByRole('dialog');
      await openTopicMore(page);
      await guide.locator('.words-details summary').click();
      await expect(guide.locator('.word-list li').first()).toBeVisible();
      await guide.getByRole('button', { name: 'Wracam do zadania' }).click();
      sawGuideWords = true;
    }
    await page.getByRole('button', { name: /^(Dalej|Zakończ)$/ }).click();
    if (await page.locator('.summary').count()) break;
  }
  expect(sawTranslation).toBe(true);
  expect(sawApostrophe).toBe(true);
  expect(sawGuideWords).toBe(true);
});

test('angielski: czytanie ze słówkami z tekstu i plan potwierdzany sprawdzianem próbnym', async ({ page }) => {
  await onboard(page, 'Zosia', 5);
  await page.locator('.subject-big', { hasText: 'Angielski' }).click();
  await openSubjectMore(page);
  await page
    .getByRole('button', { name: /Czytanie po angielsku/ })
    .first()
    .click();
  await openTopicMore(page);
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  await expect(page.locator('details.passage[open]')).toBeVisible();
  await page.locator('.passage-words summary').click();
  await expect(page.locator('.passage-words .word-list li').first()).toBeVisible();
  await snap(page, 'f34-english-reading', true);
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await expect(page.getByRole('heading', { name: 'Angielski' })).toBeVisible();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  await parentLogin(page);
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await page.getByPlaceholder('np. Sprawdzian z ułamków').fill('Sprawdzian: Unit 0');
  // Cały dział jednym stuknięciem: wszystkie tematy z angielskiego.
  await page.getByRole('group', { name: 'Angielski' }).getByRole('button', { name: 'Zaznacz wszystkie (9)' }).click();
  await expect(page.locator('.check-row', { hasText: 'Have got' }).locator('input')).toBeChecked();
  await page.getByRole('button', { name: 'Zapisz plan (9)' }).click();
  await expect(page.getByText('Opanowanie materiału jeszcze niepotwierdzone.')).toBeVisible();
  await snap(page, 'f35-english-parent-plan', true);
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);

  await expect(page.locator('details.plan-card > summary', { hasText: 'Sprawdzian: Unit 0' })).toBeVisible();
  await expect(page.locator('.plan-check')).toContainText('Ocena 5 lub 6 potwierdzi');
  await snap(page, 'f36-english-home-plan', true);
  await openSubjectMore(page);
  await page.getByRole('button', { name: /Sprawdzian próbny/ }).click();
  // Po 3 pytania z każdego z 9 tematów.
  await expect(page.getByText('Pytanie 1 z 27')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Podpowiedź' })).toHaveCount(0);
  await runExam(page);
  await expect(page.locator('.grade-num')).toBeVisible();
  await snap(page, 'f37-english-exam-summary', true);
  await page.locator('.summary .btn-primary').last().click();
  await expect(page.getByRole('heading', { name: 'Angielski' })).toBeVisible();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  // Wynik sprawdzianu próbnego widać na karcie planu (ocena 5 lub 6 = materiał opanowany).
  await expect(page.locator('.plan-check, .plan-done')).toContainText(/Sprawdzian próbny|sprawdzian próbny/);
  await expect(page.locator('.plan-check, .plan-done')).toContainText(/\d+\/27/);

  // Powtórka z własnych błędów: zadania z planu, w których dziecko pomyliło się na sprawdzianie.
  await snap(page, 'f38-plan-after-exam', true);
  await page.getByRole('button', { name: /Popraw moje błędy \(\d+\)/ }).click();
  await expect(page.getByRole('button', { name: 'Sprawdź' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Podpowiedź' })).toBeVisible();
});

test('rozdziały: plansza angielskiego pokazuje Unit 0, sprawdzian jest z rozdziału', async ({ page }) => {
  await onboard(page, 'Zosia', 5);
  await page.locator('.subject-big', { hasText: 'Angielski' }).click();
  await openSubjectMore(page);
  const chips = page.getByRole('group', { name: 'Dział' });
  await expect(chips.getByRole('button', { name: /Unit 0/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(chips.getByRole('button', { name: /Unit 0/ })).toContainText('0/9');
  await snap(page, 'f40-english-units', true);
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Sprawdzian: Unit 0/ }).click();
  await expect(page.getByRole('dialog', { name: 'Sprawdzian' }).locator('.check-row')).toHaveCount(9);
  await page.keyboard.press('Escape');
  // Matematyka i polski też mają działy: plansza pokazuje jeden, sprawdzian jest z wybranego działu.
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  const mat = page.getByRole('group', { name: 'Dział' });
  await expect(mat.getByRole('button')).toHaveText([/^Działania pisemne/, /^Ułamki zwykłe/, /^Ułamki dziesiętne/, /^Geometria/, /^Liczby i działania/]);
  await expect(mat.getByRole('button', { name: /^Działania pisemne/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.subject-board').getByRole('button', { name: /Ułamki: skracanie/ })).toHaveCount(0);
  await openUnit(page, 'Ułamki zwykłe');
  await expect(
    page
      .locator('.subject-board')
      .getByRole('button', { name: /Ułamki: skracanie/ })
      .first(),
  ).toBeVisible();
  await expect(page.locator('.subject-board').getByRole('button', { name: /Dzielenie pisemne/ })).toHaveCount(0);
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Sprawdzian: Ułamki zwykłe/ }).click();
  await expect(page.getByRole('dialog', { name: 'Sprawdzian' }).locator('.check-row')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /^Sprawdzian/ })).toBeVisible();

  // W panelu rodzica rozdział widać przy temacie i w planie.
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  await parentLogin(page);
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  const planEnglish = page.getByRole('group', { name: 'Angielski' }).first();
  await expect(planEnglish.locator('.unit-fold > summary', { hasText: 'Unit 0' })).toContainText('zaznaczone 0 z 9');
  await page.getByRole('button', { name: 'Tematy' }).click();
  const english = page.getByRole('region', { name: 'Angielski' });
  await expect(english.locator('.topic-item', { hasText: 'Have got' })).toBeHidden();
  await openFold(english, 'Unit 0');
  await expect(english.locator('.topic-item', { hasText: 'Have got' })).toBeVisible();
});

test('kartkówka od rodzica: zadanie, napisanie i wynik w panelu rodzica', async ({ page }) => {
  await onboard(page, 'Zosia', 5);
  await parentLogin(page);
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await expect(page.getByText('Nie ma zadanych kartkówek.')).toBeVisible();
  await page.getByRole('button', { name: 'Zadaj kartkówkę' }).click();
  const form = page.locator('.quiz-form');
  await form.getByPlaceholder('np. Have got i can').fill('Have got na piątek');
  await form.getByRole('group', { name: 'Liczba pytań w kartkówce' }).getByRole('button', { name: '5', exact: true }).click();
  await openFold(form, 'Unit 0');
  await form.locator('.check-row', { hasText: 'Have got' }).locator('input').check();
  await snap(page, 'f41-quiz-form', true);
  await form.getByRole('button', { name: 'Zadaj kartkówkę (5 pytań)' }).click();
  await expect(page.getByText('czeka na napisanie')).toBeVisible();
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);

  const card = page.getByRole('region', { name: 'Kartkówki od rodzica' });
  await expect(card).toContainText('Have got na piątek');
  await expect(card).toContainText('5 pytań bez podpowiedzi');
  await snap(page, 'f42-quiz-home', true);
  await card.getByRole('button', { name: /Piszę kartkówkę/ }).click();
  await expect(page.getByText('Pytanie 1 z 5')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Podpowiedź' })).toHaveCount(0);
  await runExam(page);
  await expect(page.locator('.grade-num')).toBeVisible();
  await page.locator('.summary .btn-primary').last().click();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  // Kartkówkę pisze się raz: na ekranie startowym zostaje wynik.
  await expect(card).toContainText(/Napisana: \d\/5/);
  await expect(card.getByRole('button', { name: /Piszę kartkówkę/ })).toHaveCount(0);
  // Dziecko może wrócić do swoich błędów: pytanie, własna odpowiedź, poprawna odpowiedź i wyjaśnienie.
  const good = Number((await card.innerText()).match(/Napisana: (\d)\/5/)![1]);
  const wrong = 5 - good;
  expect(wrong).toBeGreaterThan(0);
  // Ocena i „Zobacz błędy” stoją w jednej linii i mieszczą się w karcie także na wąskim telefonie —
  // nazwa oceny (np. „dostateczny”) jest w opisie, więc długa nazwa nie spycha przycisku niżej.
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  const doneRow = card.locator('.quiz-row.done');
  await expect(doneRow.locator('.quiz-meta')).toContainText(/Napisana: \d\/5 · (celujący|bardzo dobry|dobry|dostateczny|dopuszczający|niedostateczny)/);
  await expect(doneRow.locator('.pill')).toHaveText(/^ocena [1-6]$/);
  const rowBox = (await doneRow.boundingBox())!;
  const pillBox = (await doneRow.locator('.quiz-result .pill').boundingBox())!;
  const seeBox = (await doneRow.getByRole('button', { name: `Zobacz błędy (${wrong})` }).boundingBox())!;
  expect(Math.abs(pillBox.y + pillBox.height / 2 - (seeBox.y + seeBox.height / 2))).toBeLessThan(4);
  expect(seeBox.x).toBeGreaterThan(pillBox.x + pillBox.width);
  expect(seeBox.x + seeBox.width).toBeLessThanOrEqual(rowBox.x + rowBox.width);
  await snap(page, 'f42a-quiz-result-row');
  if (phone) await page.setViewportSize({ width: 390, height: 844 });
  await card.getByRole('button', { name: `Zobacz błędy (${wrong})` }).click();
  const review = page.getByRole('dialog', { name: 'Błędy: Have got na piątek' });
  await openTopicMore(page);
  await expect(review.locator('.mistake')).toHaveCount(wrong);
  await expect(review.locator('.mistake').first()).toContainText('Twoja odpowiedź');
  await expect(review.locator('.mistake').first()).toContainText('Poprawnie');
  await expect(review.locator('.mistake-why').first()).toBeVisible();
  await expect(review.getByRole('button', { name: `Popraw błędy (${wrong})` })).toBeVisible();
  // Przy każdym błędzie dziecko może zgłosić, że to zadanie jest złe.
  await expect(review.getByRole('button', { name: 'Zgłoś błąd w zadaniu' })).toHaveCount(wrong);
  await snap(page, 'f42b-quiz-review');
  await review.getByRole('button', { name: 'Zamknij' }).click();

  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (const d of '123456') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  const row = page.locator('tr', { hasText: 'Have got na piątek' });
  await expect(row).toContainText(/\d\/5/);
  await expect(row).not.toContainText('czeka na napisanie');
  await expect(page.locator('tr', { hasText: 'Kartkówka' }).last()).toContainText('Have got');
  await snap(page, 'f43-quiz-result', true);

  // Rodzic widzi, w których pytaniach były błędy, i jednym przyciskiem zadaje kartkówkę właśnie z nich.
  const quizzes = page.locator('section', { hasText: 'Kartkówki: Zosia' });
  await expect(quizzes.getByRole('button', { name: `Kartkówka z błędów (${wrong})` })).toBeVisible();
  await row.getByRole('button', { name: `Błędy (${wrong})` }).click();
  const detail = quizzes.locator('.detail-box');
  await expect(detail.locator('.mistake')).toHaveCount(wrong);
  await expect(detail.locator('.mistake').first()).toContainText('Odpowiedź');
  await snap(page, 'f44-quiz-mistakes-parent', true);
  // Rodzic też może zgłosić zadanie z listy błędów — zgłoszenie trafia na górę panelu, gdzie zapada decyzja.
  await detail.getByRole('button', { name: 'Zgłoś błąd w zadaniu' }).first().click();
  await openTopicMore(page);
  await page.getByRole('dialog', { name: 'Co jest nie tak z tym zadaniem?' }).getByRole('button', { name: 'Odpowiedź z aplikacji jest błędna' }).click();
  await expect(detail.locator('.report-sent')).toHaveCount(1);
  const fromParent = page.getByRole('region', { name: 'Zgłoszone zadania' });
  await expect(fromParent).toContainText('Zgłoszone zadania (1)');
  await expect(fromParent).toContainText('Rodzic (błędy: Zosia)');
  await fromParent.getByRole('button', { name: 'Zadanie jest dobre' }).click();
  await expect(fromParent).toHaveCount(0);
  await expect(detail.getByRole('button', { name: 'Zgłoś błąd w zadaniu' })).toHaveCount(wrong);
  await detail.getByRole('button', { name: `Zadaj kartkówkę z tych błędów (${wrong})` }).click();
  await expect(quizzes.getByRole('status')).toContainText('Zadano kartkówkę');
  const retake = quizzes.locator('tr', { hasText: 'Poprawa: Have got na piątek' });
  await expect(retake).toContainText('czeka na napisanie');
  await expect(retake).toContainText('wybrane zadania z:');
  // W historii sprawdzianów też da się rozwinąć błędy.
  const history = page.locator('section', { hasText: 'Sprawdziany i testy na start' });
  await history.getByRole('button', { name: `Pokaż (${wrong})` }).click();
  await expect(history.locator('.detail-box .mistake')).toHaveCount(wrong);
  // Napisane kartkówki rodzic chowa jednym przyciskiem do zwiniętych „Schowanych” i może je przywrócić.
  // (Wiersz „Poprawa: Have got na piątek” też zawiera tę nazwę — szukamy dokładnego tytułu.)
  const quizRow = quizzes.locator('tr').filter({ has: page.locator('b', { hasText: /^Have got na piątek$/ }) });
  await quizzes.getByRole('button', { name: 'Schowaj napisane (1)' }).click();
  await expect(quizRow).toHaveCount(0);
  const hidden = quizzes.locator('details.hidden-quizzes');
  await expect(hidden).toContainText('Schowane kartkówki (1)');
  await hidden.locator('summary').click();
  await expect(hidden).toContainText(/Have got na piątek · \d\/5, ocena [1-6]/);
  await snap(page, 'f44b-quiz-hidden-parent', true);
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);
  // Schowana przez rodzica znika też z ekranu dziecka; nienapisana „Poprawa” zostaje.
  await expect(card.locator('.quiz-row', { hasText: /^Have got na piątek/ })).toHaveCount(0);
  await expect(card).toContainText('Poprawa: Have got na piątek');
  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (const d of '123456') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await quizzes.locator('details.hidden-quizzes summary').click();
  await quizzes.locator('details.hidden-quizzes').getByRole('button', { name: 'Przywróć' }).click();
  await expect(quizRow).toContainText(/\d\/5/);
  await expect(quizzes.locator('details.hidden-quizzes')).toHaveCount(0);
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);
  // Dziecko samo chowa napisaną kartkówkę „×” — u niego znika, a rodzic nadal widzi wynik (z dopiskiem).
  const written = card.locator('.quiz-row.done', { hasText: 'Have got na piątek' });
  await expect(written).toHaveCount(1);
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  const hideBox = (await written.getByRole('button', { name: 'Schowaj kartkówkę: Have got na piątek' }).boundingBox())!;
  const titleBox = (await written.locator('.quiz-info b').boundingBox())!;
  const writtenBox = (await written.boundingBox())!;
  expect(hideBox.x + hideBox.width).toBeLessThanOrEqual(writtenBox.x + writtenBox.width + 1);
  expect(hideBox.x).toBeGreaterThanOrEqual(titleBox.x + titleBox.width - 1);
  await snap(page, 'f42c-quiz-hide-child');
  if (phone) await page.setViewportSize({ width: 390, height: 844 });
  await written.getByRole('button', { name: 'Schowaj kartkówkę: Have got na piątek' }).click();
  await expect(written).toHaveCount(0);
  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (const d of '123456') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await expect(quizRow).toContainText('Zosia schował(a) ją u siebie');
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);

  // Dziecko dostaje kartkówkę dokładnie z tych pytań.
  const again = card.locator('.quiz-row', { hasText: 'Poprawa: Have got na piątek' });
  await expect(again).toContainText(new RegExp(`${wrong} pyta(nie|nia|ń) bez podpowiedzi`));
  await again.getByRole('button', { name: /Piszę kartkówkę/ }).click();
  await expect(page.getByText(`Pytanie 1 z ${wrong}`)).toBeVisible();
});

test('PIN rodzica: nowy ma 6 cyfr, stary 4-cyfrowy wpuszcza raz i każe ustawić nowy', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  // Urządzenie ze starszej wersji aplikacji: w ustawieniach jest 4-cyfrowy PIN (1234).
  await page.evaluate(async () => {
    const salt = 'sol';
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:1234`));
    const hash = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
    await new Promise<void>((resolve, reject) => {
      const open = indexedDB.open('wyspy-wiedzy');
      open.onsuccess = () => {
        const tx = open.result.transaction('docs', 'readwrite');
        tx.objectStore('docs').put({
          k: 'settings:family',
          kind: 'settings',
          id: 'family',
          data: { id: 'family', parentPinHash: hash, pinSalt: salt, updatedAt: new Date().toISOString() },
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      };
      open.onerror = () => reject(open.error);
    });
  });
  await page.reload();
  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (const d of '1234') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await expect(page.getByRole('heading', { name: 'Ustaw nowy PIN (6 cyfr)' })).toBeVisible();
  // Krótszego PIN-u nie da się już ustawić.
  for (const d of '6543') await page.getByRole('button', { name: d, exact: true }).click();
  await expect(page.getByRole('button', { name: 'Zatwierdź' })).toBeDisabled();
  for (const d of '21') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await expect(page.getByRole('heading', { name: 'Powtórz PIN' })).toBeVisible();
  for (const d of '654321') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await expect(page.getByRole('heading', { name: /^Postępy:/ })).toBeVisible();

  // Od teraz obowiązuje tylko nowy PIN.
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);
  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (const d of '1234') await page.getByRole('button', { name: d, exact: true }).click();
  await expect(page.getByRole('button', { name: 'Zatwierdź' })).toBeDisabled();
  for (const d of '56') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await expect(page.getByText('Zły PIN.')).toBeVisible();
  for (const d of '654321') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await expect(page.getByRole('heading', { name: /^Postępy:/ })).toBeVisible();
  // W ustawieniach też tylko 6 cyfr.
  await page.getByRole('button', { name: 'Ustawienia' }).click();
  await page.getByLabel('Nowy PIN').fill('12345');
  await expect(page.getByRole('button', { name: 'Zmień PIN' })).toBeDisabled();
  await page.getByLabel('Nowy PIN').fill('123456');
  await expect(page.getByRole('button', { name: 'Zmień PIN' })).toBeEnabled();
});

test('tryb nauki: karty lekcji, pytania kontrolne, powtórka rozdziału i kroki na karcie planu', async ({ page }) => {
  await onboard(page, 'Zosia', 5);
  await page.locator('.subject-big', { hasText: 'Angielski' }).click();
  await openSubjectMore(page);
  await page
    .getByRole('button', { name: /To be: am, is, are/ })
    .first()
    .click();
  await openTopicMore(page);
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Poznaj temat/ })
    .click();

  // Karty: każda na jeden ekran, przechodzi się „Dalej”.
  const title = page.locator('.pr-prompt h1');
  const dalej = page.getByRole('button', { name: 'Dalej' });
  await expect(title).toHaveText('Najważniejsze');
  await expect(page.locator('.lesson-list li')).toHaveCount(3);
  await snap(page, 'f50-lesson-key');
  await dalej.click();
  await expect(title).toHaveText('Krok po kroku');
  await snap(page, 'f51-lesson-steps');
  await dalej.click();
  await expect(title).toHaveText('Przykład');
  await expect(page.locator('.lesson-example .result')).toContainText('Czyli:');
  await snap(page, 'f52-lesson-example');
  await dalej.click();
  await expect(title).toHaveText('Tak — nie tak');
  await expect(page.getByText('Część 1 z 2')).toBeVisible();
  await expect(page.locator('.lesson-pair')).toHaveCount(2);
  await expect(page.locator('.lp-good').first()).toHaveText('Yes, he is.');
  await expect(page.locator('.lp-bad').first()).toHaveText("Yes, he's.");
  await expect(page.locator('.lp-why').first()).toContainText(/^Bo skrót 's zapowiada/);
  await snap(page, 'f53-lesson-pairs');
  await page.getByRole('button', { name: 'Wstecz' }).click();
  await expect(title).toHaveText('Przykład');
  await dalej.click();
  await dalej.click();
  await expect(page.getByText('Część 2 z 2')).toBeVisible();
  await dalej.click();
  await expect(title).toHaveText('Jak to zapamiętać');
  await snap(page, 'f54-lesson-trick');
  await dalej.click();

  // Pytania kontrolne: wyjaśnienie od razu po odpowiedzi.
  await expect(page.getByText('Sprawdź się: pytanie 1 z 3')).toBeVisible();
  await page.locator('.opt', { hasText: /^are$/ }).click();
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.good')).toContainText('My friends → they → are.');
  await dalej.click();
  await page.locator('.opt', { hasText: "Yes, she's." }).click();
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.bad')).toContainText('Poprawnie: Yes, she is.');
  await snap(page, 'f55-lesson-check');
  await dalej.click();
  await page.locator('.gap').fill('aren’t');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.good')).toBeVisible();
  await page.getByRole('button', { name: 'Kończę lekcję' }).click();

  await expect(page.getByRole('heading', { name: 'Lekcja przeczytana!' })).toBeVisible();
  await expect(page.getByText('Pytania kontrolne: 2 z 3')).toBeVisible();
  await expect(page.getByText('+5 muszelek za pierwszą lekcję z tego tematu')).toBeVisible();
  await snap(page, 'f56-lesson-done');
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  // Lekcję można powtórzyć; pytania kontrolne nie zmieniają poziomu tematu.
  await page
    .getByRole('button', { name: /To be: am, is, are/ })
    .first()
    .click();
  await openTopicMore(page);
  await expect(page.getByRole('dialog').getByRole('button', { name: /^Poznaj temat/ })).toBeVisible();
  await expect(page.getByRole('dialog').locator('.level-chip')).toHaveText('Nowy');
  await page.keyboard.press('Escape');

  // Powtórka rozdziału: najważniejsze rzeczy ze wszystkich tematów na jednej stronie.
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Powtórka: Unit 0/ }).click();
  await expect(page.getByRole('heading', { name: 'Powtórka: Unit 0' })).toBeVisible();
  await expect(page.locator('.sheet-topic')).toHaveCount(9);
  await expect(page.locator('.sheet-topic').first().getByRole('button', { name: 'Powtórz lekcję' })).toBeVisible();
  await expect(page.locator('.sheet-topic').nth(1).getByRole('button', { name: 'Cała lekcja' })).toBeVisible();
  await snap(page, 'f57-review-sheet', true);
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  // Karta planu prowadzi po kolei: Nauka → Ćwiczenia → Sprawdzian próbny.
  await parentLogin(page);
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await page.getByPlaceholder('np. Sprawdzian z ułamków').fill('Sprawdzian: Unit 0');
  await page.getByRole('group', { name: 'Angielski' }).getByRole('button', { name: 'Zaznacz wszystkie (9)' }).click();
  await page.getByRole('button', { name: 'Zapisz plan (9)' }).click();
  await page.getByRole('button', { name: 'Postępy' }).click();
  await openParentStats(page);
  await expect(page.locator('tr', { hasText: 'Nauka (lekcja)' })).toContainText('To be: am, is, are');
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);

  const steps = page.getByRole('list', { name: 'Kolejność nauki' }).getByRole('listitem');
  await expect(steps).toHaveCount(3);
  await expect(steps.nth(0)).toContainText('Nauka');
  await expect(steps.nth(0)).toContainText('1/9 lekcji');
  await expect(steps.nth(0)).toHaveClass(/now/);
  await expect(steps.nth(1)).toContainText('0/9 na poziomie „Biegły”');
  await expect(steps.nth(2)).toContainText('27 pytań');
  await snap(page, 'f58-plan-steps', true);
  await page.getByRole('button', { name: 'Powtórka przed sprawdzianem' }).click();
  await expect(page.getByRole('heading', { name: 'Powtórka przed sprawdzianem: Sprawdzian: Unit 0' })).toBeVisible();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  // Następna lekcja z planu to pierwszy temat, którego lekcji dziecko jeszcze nie czytało.
  await page.locator('.today-start').click();
  await expect(page.locator('.pr-topic')).toHaveText('Nauka · Kraje i narodowości');
  await page.getByRole('button', { name: 'Zamknij lekcję' }).click();
  await expect(page.getByText('Cześć, Zosia!')).toBeVisible();
});

test('dzielenie pisemne: słupki z kratkami w temacie i w karcie „Teraz”, lekcja krok po kroku', async ({ page }) => {
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  await onboard(page, 'Ola', 5);
  const keys = page.getByRole('group', { name: 'Cyfry do wpisania' });
  const grid = page.getByRole('group', { name: /Słupek do uzupełnienia/ });
  const quit = async () => {
    await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();
  };
  const currentDivision = async () => {
    const [, a, b] = (await grid.getAttribute('aria-label'))!.match(/(\d+) : (\d+)/)!;
    return { a: Number(a), b: Number(b), inputs: divisionInputs(divisionLayout(Number(a), Number(b))) };
  };

  // Na starcie nie ma już osobnej karty dzielenia: „Teraz” pokazuje polecany temat, a słupki są przy swoich tematach.
  const now = page.getByRole('region', { name: 'Twoje zadanie na dziś' });
  await expect(now).toContainText('Twoje zadanie na dziś');
  await expect(page.getByRole('group', { name: 'Nowe liczby bez końca' })).toHaveCount(0);

  // Matematyka: dział „Działania pisemne”, polecany temat ma przyciski „Nowe liczby bez końca”.
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  await page
    .getByRole('button', { name: /Dzielenie pisemne bez reszty/ })
    .first()
    .click();
  await openTopicMore(page);
  const trainers = page.getByRole('dialog').getByRole('group', { name: 'Nowe liczby bez końca' });
  await expect(trainers.getByRole('button')).toHaveText(['Dzielnik jednocyfrowy', 'Dzielnik dwucyfrowy', /Sprawdzenie: mnożenie pisemne/]);
  await snap(page, 'f39-division-trainers');

  // Bez reszty, dzielnik jednocyfrowy: od razu słupek z kratkami, seria 5 przykładów.
  await trainers.getByRole('button', { name: 'Trening: Dzielenie pisemne przez liczbę jednocyfrową — bez reszty' }).click();
  await expect(page.locator('.pr-prompt h1')).toHaveText('Oblicz pisemnie. Wpisz cyfry w kratki.');
  await expect(page.getByText('1 / 5')).toBeVisible();
  const first = await currentDivision();
  expect(first.b).toBeLessThan(10);
  expect(first.a % first.b).toBe(0);
  await expect(page.locator('.ldiv-in')).toHaveCount(first.inputs.length);
  await expect(page.getByRole('button', { name: 'Sprawdź' })).toBeDisabled();
  if (phone) {
    // Cały słupek i klawiatura mieszczą się nad stopką.
    const foot = (await page.locator('.pr-foot').boundingBox())!;
    const kb = (await keys.boundingBox())!;
    expect(kb.y + kb.height).toBeLessThanOrEqual(foot.y + 1);
  }
  // Same jedynki: błędne kratki na czerwono, pod spodem poprawny słupek, który można przejść krok po kroku.
  for (let k = 0; k < first.inputs.length; k++) await keys.getByRole('button', { name: '1', exact: true }).click();
  await snap(page, 'f41-division-grid');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.bad')).toBeVisible();
  expect(await page.locator('.ldiv-in.bad').count()).toBeGreaterThan(0);
  const sol = page.getByRole('region', { name: 'Rozwiązanie w słupku' });
  await expect(sol.getByRole('img', { name: `Dzielenie pisemne: ${first.a} podzielić przez ${first.b}` })).toBeVisible();
  await sol.getByRole('button', { name: 'Pokaż krok po kroku' }).click();
  await expect(sol.getByText(/^Krok 1 z \d+/)).toBeVisible();
  await snap(page, 'f41-division-solution', true);
  // Trening zaczęty w przedmiocie wraca do przedmiotu.
  await quit();
  await expect(page.getByRole('heading', { name: 'Matematyka' })).toBeVisible();

  // Karta tematu „z resztą” ma swoje treningi: dzielnik dwucyfrowy, poprawne cyfry w kolejności pisania.
  await page
    .getByRole('button', { name: /Dzielenie pisemne z resztą/ })
    .first()
    .click();
  await openTopicMore(page);
  const sheetTrainers = page.getByRole('dialog').getByRole('group', { name: 'Nowe liczby bez końca' });
  await openTopicMore(page);
  await expect(sheetTrainers.getByRole('button')).toHaveCount(3);
  await snap(page, 'f39-topic-trainers');
  await sheetTrainers.getByRole('button', { name: 'Trening: Dzielenie pisemne przez liczbę dwucyfrową — z resztą' }).click();
  await expect(page.locator('.pr-prompt h1')).toContainText('na dole zostanie reszta');
  const second = await currentDivision();
  expect(second.b).toBeGreaterThanOrEqual(10);
  expect(second.a % second.b).toBeGreaterThan(0);
  await expect(page.locator('.ldiv-in')).toHaveCount(second.inputs.length);
  // Pomyłkę da się cofnąć klawiszem ⌫.
  await keys.getByRole('button', { name: second.inputs[0].ch === '9' ? '8' : '9', exact: true }).click();
  await keys.getByRole('button', { name: 'Usuń cyfrę' }).click();
  await keys.getByRole('button', { name: 'Usuń cyfrę' }).click();
  for (const c of second.inputs) await keys.getByRole('button', { name: c.ch, exact: true }).click();
  await snap(page, 'f42-division-grid-done');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.good')).toBeVisible();
  await expect(page.locator('.ldiv-in.ok')).toHaveCount(second.inputs.length);
  await expect(page.getByRole('region', { name: 'Rozwiązanie w słupku' })).toHaveCount(0);
  await quit();

  // Start pamięta, co było ćwiczone ostatnio: „Teraz” pokazuje ten temat razem z jego treningami.
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  await expect(now).toContainText('Dzielenie pisemne z resztą');
  await expect(now.getByRole('heading', { name: /Dzielenie pisemne z resztą/ })).toBeVisible();
  await now.getByRole('button', { name: 'Zobacz temat i inne możliwości' }).click();
  await openTopicMore(page);
  // …i treningi całego działu: bez reszty i z resztą, dzielnik jedno- i dwucyfrowy — bez wchodzenia w przedmiot.
  await expect(page.getByRole('dialog').getByRole('group', { name: 'Nowe liczby bez końca' })).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('button', { name: /^Trening: Dzielenie pisemne/ })).toHaveCount(2);
  await snap(page, 'f39-now-recent');

  // Sprawdzenie mnożeniem pisemnym: też kratki, wpisywane od prawej strony.
  await page.getByRole('dialog').getByRole('button', { name: 'Trening: Mnożenie pisemne' }).click();
  await expect(page.locator('.pr-prompt h1')).toContainText('Pomnóż pisemnie');
  const mulGrid = page.getByRole('group', { name: /Mnożenie pisemne do uzupełnienia/ });
  const [, x, y] = (await mulGrid.getAttribute('aria-label'))!.match(/(\d+) · (\d+)/)!;
  const mul = multiplicationLayout(Number(x), Number(y));
  await expect(page.locator('.ldiv-in')).toHaveCount(mul.inputs.length);
  // Najpierw z błędem w ostatniej kratce: czerwona kratka i gotowe mnożenie do porównania.
  for (const c of mul.inputs.slice(0, -1)) await keys.getByRole('button', { name: c.ch, exact: true }).click();
  await keys.getByRole('button', { name: mul.inputs[mul.inputs.length - 1].ch === '5' ? '6' : '5', exact: true }).click();
  await snap(page, 'f43-multiplication-grid');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.bad')).toBeVisible();
  await expect(page.locator('.ldiv-in.bad')).toHaveCount(1);
  await expect(
    page.getByRole('region', { name: 'Rozwiązanie mnożenia' }).getByRole('img', { name: `Mnożenie pisemne: ${x} razy ${y} równa się ${mul.product}` }),
  ).toBeVisible();
  await snap(page, 'f43-multiplication-solution', true);
  // Trening zaczęty z karty „Teraz” wraca na start.
  await quit();
  await expect(now).toBeVisible();

  // Matematyka: w dziale „Działania pisemne” są dwa tematy — bez reszty i z resztą.
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  await expect(page.getByRole('button', { name: /Dzielenie pisemne z resztą/ }).first()).toBeVisible();
  await page
    .getByRole('button', { name: /Dzielenie pisemne bez reszty/ })
    .first()
    .click();
  await openTopicMore(page);
  const sheet = page.getByRole('dialog');
  await openTopicMore(page);
  // Ściąga ma gotowy słupek 936 : 4.
  await expect(sheet.getByRole('img', { name: 'Dzielenie pisemne: 936 podzielić przez 4' })).toBeVisible();
  await sheet.getByRole('button', { name: /^Poznaj temat/ }).click();

  // Lekcja: najważniejsze → krok po kroku → słupek odsłaniany tym samym dużym przyciskiem.
  await page.getByRole('button', { name: /Dalej/ }).click();
  await page.getByRole('button', { name: /Dalej/ }).click();
  await expect(page.getByRole('heading', { name: 'Przykład krok po kroku' })).toBeVisible();
  await expect(page.getByText('936 : 4 · przykład 1 z 3')).toBeVisible();
  await expect(page.getByText('Krok 1 z 10')).toBeVisible();
  await expect(page.locator('.ldiv-quotient')).toHaveCount(0);
  await page.getByRole('button', { name: 'Następny krok' }).click();
  await expect(page.locator('.ldiv-text')).toContainText('Ile razy 4 mieści się w 9? 2 razy');
  await expect(page.locator('.ldiv-quotient')).toHaveText(['2']);
  if (phone) {
    // Na telefonie opis kroku i przyciski są widoczne bez przewijania, „Wstecz” i „Następny krok” stoją w jednym rzędzie.
    const back = (await page.getByRole('button', { name: 'Wstecz' }).boundingBox())!;
    const next = (await page.getByRole('button', { name: 'Następny krok' }).boundingBox())!;
    expect(Math.abs(back.y + back.height / 2 - (next.y + next.height / 2))).toBeLessThan(8);
    const text = (await page.locator('.ldiv-text').boundingBox())!;
    expect(text.y + text.height).toBeLessThan(next.y);
  }
  await page.getByRole('button', { name: 'Wstecz' }).click();
  await expect(page.getByText('Krok 1 z 10')).toBeVisible();
  for (let i = 0; i < 9; i++) await page.getByRole('button', { name: 'Następny krok' }).click();
  await expect(page.locator('.ldiv-quotient')).toHaveText(['2', '3', '4']);
  await expect(page.locator('.ldiv-text')).toContainText('Wynik: 936 : 4 = 234. Sprawdzenie: 234 · 4 = 936.');
  await snap(page, 'f40-division-lesson');
  // Po ostatnim kroku przycisk prowadzi do następnej karty (drugi przykład: 156 : 3).
  await page.getByRole('button', { name: /Dalej/ }).click();
  await expect(page.getByText('156 : 3 · przykład 2 z 3')).toBeVisible();
  await page.getByRole('button', { name: 'Następny krok' }).click();
  await expect(page.locator('.ldiv-text')).toContainText('bierzemy dwie cyfry: 15');
  await page.getByRole('button', { name: 'Zamknij lekcję' }).click();

  // Ćwiczenia tematu to same słupki z kratkami (temat „z resztą” — z resztą).
  await page
    .getByRole('button', { name: /Dzielenie pisemne z resztą/ })
    .first()
    .click();
  await openTopicMore(page);
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  await expect(page.locator('.pr-prompt h1')).toContainText('Oblicz pisemnie');
  const third = await currentDivision();
  expect(third.a % third.b).toBeGreaterThan(0);
  await expect(page.locator('.ldiv-in')).toHaveCount(third.inputs.length);
  await expect(page.locator('.gap')).toHaveCount(0);
  // Bez żadnej odpowiedzi wyjście nie pyta o potwierdzenie.
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();

  // W „Treningu bez końca” słupki nie mają gier na czas.
  await openSubjectMore(page);
  await page.getByRole('button', { name: /Trening bez końca/ }).click();
  const rows = page.getByRole('dialog').locator('.gen-row', { hasText: 'Dzielenie pisemne' });
  await openTopicMore(page);
  await expect(rows).toHaveCount(4);
  await expect(rows.getByRole('button', { name: 'Trening' })).toHaveCount(4);
  await expect(rows.getByRole('button', { name: /Błyskawica|Pary/ })).toHaveCount(0);
});

test('porządek tematów: rodzic przypina „Teraz”, przenosi dział do „Skończonych” i decyduje po terminie planu', async ({ page }) => {
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  await onboard(page, 'Ola', 5);

  await expect(page.getByRole('region', { name: 'Twoje zadanie na dziś' })).toBeVisible();
  await expect(page.locator('details.fold')).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'Menu ucznia' })).toBeVisible();
  await snap(page, 'f60-start-short', true);

  // Rodzic: Tematy dla Oli — działy zwinięte, stan tematu jednym dotknięciem.
  await parentLogin(page);
  await page.getByRole('button', { name: 'Tematy' }).click();
  const who = page.getByRole('group', { name: 'Dla kogo' });
  await expect(who.getByRole('button', { name: /Ola · kl\. 5/ })).toHaveAttribute('aria-pressed', 'true');
  const mat = page.getByRole('region', { name: 'Matematyka' });
  await expect(mat.locator('.unit-fold')).toHaveCount(5);
  await expect(mat.locator('.unit-fold[open]')).toHaveCount(0);
  // Tematy klasy 3 są tylko w widoku „Wszystkie tematy”.
  await expect(page.getByRole('region', { name: 'Język polski' }).locator('.unit-fold > summary', { hasText: 'Części mowy' })).toHaveCount(0);
  await who.getByRole('button', { name: 'Wszystkie tematy' }).click();
  await expect(page.getByRole('region', { name: 'Język polski' }).locator('.unit-fold > summary', { hasText: 'Części mowy' })).toHaveCount(1);
  await expect(page.getByRole('group', { name: /^Stan tematu/ })).toHaveCount(0);
  await who.getByRole('button', { name: /Ola · kl\. 5/ }).click();

  await openFold(mat, 'Działania pisemne');
  await mat.getByRole('group', { name: 'Stan tematu: Dzielenie pisemne bez reszty' }).getByRole('button', { name: 'Teraz' }).click();
  await mat.getByRole('group', { name: 'Stan tematu: Dzielenie pisemne z resztą' }).getByRole('button', { name: 'Teraz' }).click();
  await expect(mat.locator('.unit-fold > summary', { hasText: 'Działania pisemne' })).toContainText('teraz: 2');
  await openFold(mat, 'Liczby i działania');
  await mat.getByRole('button', { name: 'Cały dział: skończony' }).last().click();
  await expect(mat.locator('.unit-fold > summary', { hasText: 'Liczby i działania' })).toContainText('skończony');
  await expect(mat.getByRole('group', { name: 'Stan tematu: Cechy podzielności' }).getByRole('button', { name: 'Skończony' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await snap(page, 'f61-parent-topic-states', true);

  // Plan powstał sam (bez terminu) i ma oba tematy; lista w edytorze planu ma zwijane działy.
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  await expect(page.getByRole('button', { name: 'Zapisz plan (2)' })).toBeVisible();
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);

  // Dziecko: „Teraz” to plan od rodzica z tematami i treningami; polecanego tematu już tu nie ma.
  const plan = page.getByRole('region', { name: 'Plan od rodzica' });
  await expect(plan).toContainText('Cały plan');
  await expect(page.getByRole('region', { name: 'Teraz' })).toHaveCount(0);
  await expect(plan.locator('.plan-topic')).toHaveText([/Dzielenie pisemne bez reszty/, /Dzielenie pisemne z resztą/]);
  const trainers = plan.getByRole('group', { name: 'Nowe liczby bez końca' });
  await expect(trainers.locator('.trainer-kind-name')).toHaveText(['Dzielenie pisemne bez reszty', 'Dzielenie pisemne z resztą']);
  await expect(trainers.getByRole('button', { name: /^Trening: Dzielenie pisemne/ })).toHaveCount(4);
  await expect(trainers.getByRole('button', { name: 'Trening: Mnożenie pisemne' })).toHaveCount(1);
  await snap(page, 'f62-start-plan', true);

  // Matematyka: skończony dział zszedł z planszy do zwiniętej sekcji; temat dalej da się otworzyć.
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  await expect(page.locator('.clear-topic.recommended')).toContainText('Z planu rodzica');
  await expect(page.getByRole('group', { name: 'Dział' }).getByRole('button')).toHaveText([
    /^Działania pisemne/,
    /^Ułamki zwykłe/,
    /^Ułamki dziesiętne/,
    /^Geometria/,
  ]);
  if (phone) {
    const row = page.getByRole('group', { name: 'Dział' });
    const box = (await row.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  const done = page.locator('details.done-topics');
  await expect(done.locator('summary')).toContainText('Skończone · 2');
  await expect(done.getByRole('button', { name: /Cechy podzielności/ })).toBeHidden();
  await done.locator('summary').click();
  await expect(done).toContainText('Cechy podzielności');
  await snap(page, 'f63-subject-done', true);
  await done.getByRole('button', { name: /Cechy podzielności/ }).click();
  await expect(page.getByRole('dialog')).toContainText('skończony');
  await page.getByRole('dialog').getByRole('button', { name: 'Zamknij' }).click();
  // Sprawdzian: skończone tematy są na liście (niezaznaczone); test na start ich nie obejmuje (6 tematów × 3 pytania).
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Sprawdzian: Działania pisemne/ }).click();
  const setup = page.getByRole('dialog', { name: 'Sprawdzian' });
  await openTopicMore(page);
  await expect(setup.locator('.check-row')).toHaveCount(4);
  await expect(setup.locator('.check-row', { hasText: 'skończony' })).toHaveCount(2);
  await expect(setup.locator('.check-row', { hasText: 'skończony' }).locator('input:checked')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /^Test na start/ })).toContainText('18 pytań');

  // Po terminie planu rodzic dostaje jedno pytanie. „Przenieś do skończonych” zdejmuje tematy z planszy i zamyka plan.
  await page.clock.install({ time: new Date() });
  await page.getByRole('button', { name: 'Panel rodzica' }).click();
  for (const d of '123456') await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Zatwierdź' }).click();
  await expect(page.getByRole('region', { name: /Termin planu minął/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Plan i sprawdziany' }).click();
  await openParentPlan(page);
  const d = new Date();
  d.setDate(d.getDate() + 1);
  await page.getByLabel('Termin (opcjonalnie)').fill(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  await page.getByRole('button', { name: 'Zapisz plan (2)' }).click();
  await expect(page.getByText('Zapisano plan: Ola.')).toBeVisible();
  await page.clock.fastForward(72 * 3_600_000);
  await page.getByRole('button', { name: 'Postępy' }).click();
  await openParentStats(page);
  const notice = page.getByRole('region', { name: 'Termin planu minął: Ola' });
  await expect(notice).toContainText('Dzielenie pisemne bez reszty, Dzielenie pisemne z resztą');
  await snap(page, 'f64-plan-expired', true);
  await notice.getByRole('button', { name: 'Przenieś do skończonych' }).click();
  await expect(notice).toHaveCount(0);
  await page.getByRole('button', { name: 'Tematy' }).click();
  await expect(page.getByRole('region', { name: 'Matematyka' }).locator('.unit-fold > summary', { hasText: 'Działania pisemne' })).toContainText('skończony');
  // Przywrócenie działu wraca go na planszę dziecka.
  await openFold(page.getByRole('region', { name: 'Matematyka' }), 'Liczby i działania');
  await page.getByRole('region', { name: 'Matematyka' }).getByRole('button', { name: 'Przywróć dział na planszę' }).click();
  await page.getByRole('button', { name: 'Wyjdź' }).click();
  await openPlan(page);
  await expect(page.getByRole('region', { name: 'Plan od rodzica' })).toHaveCount(0);
  await page.locator('.subject-big', { hasText: 'Matematyka' }).click();
  await openSubjectMore(page);
  await expect(page.getByRole('group', { name: 'Dział' }).getByRole('button')).toHaveText([
    /^Ułamki zwykłe/,
    /^Ułamki dziesiętne/,
    /^Geometria/,
    /^Liczby i działania/,
  ]);
  await expect(page.locator('details.done-topics summary')).toContainText('Skończone · 2');
});

test('zgłoszenie błędu w zadaniu: dziecko zgłasza, rodzic wyłącza zadanie i włącza je z powrotem', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await page.locator('.subject-big', { hasText: 'Język polski' }).click();
  await openSubjectMore(page);
  await page.locator('.clear-topic').first().click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  await openTopicMore(page);
  // Odpowiadamy „jakkolwiek”, aż trafi się zła odpowiedź — dopiero wtedy jest co zgłaszać.
  const foot = page.locator('.pr-foot.bad');
  for (let i = 0; i < 14; i++) {
    await expect(page.getByRole('button', { name: 'Sprawdź' })).toBeVisible();
    await answerAny(page);
    await page.getByRole('button', { name: 'Sprawdź' }).click();
    await expect(page.locator('.pr-foot.good, .pr-foot.bad')).toBeVisible();
    if (await foot.count()) break;
    // Po dobrej odpowiedzi nie ma czego zgłaszać.
    await expect(page.getByRole('button', { name: 'Zgłoś błąd w zadaniu' })).toHaveCount(0);
    await page.waitForTimeout(750);
    await page.getByRole('button', { name: /^(Dalej|Zakończ)$/ }).click();
  }
  await expect(foot).toBeVisible();
  const topicTitle = (await page.locator('.pr-topic').innerText()).replace(' · druga szansa', '').trim();
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  await expect(foot.getByRole('button', { name: /^(Dalej|Zakończ)$/ })).toBeInViewport({ ratio: 1 });
  await snap(page, 'f70-report-link');
  await foot.getByRole('button', { name: 'Zgłoś błąd w zadaniu' }).click();
  const ask = page.getByRole('dialog', { name: 'Co jest nie tak z tym zadaniem?' });
  await openTopicMore(page);
  const question = (await ask.locator('.report-q').innerText()).trim();
  expect(question.length).toBeGreaterThan(5);
  for (const reason of ['Moja odpowiedź też jest dobra', 'Poprawna odpowiedź jest zła', 'Nie rozumiem pytania'])
    await expect(ask.getByRole('button', { name: reason })).toBeInViewport({ ratio: 1 });
  await snap(page, 'f71-report-dialog');
  // Enter przy otwartym oknie nie przeskakuje do następnego zadania.
  await page.keyboard.press('Escape');
  await expect(ask).toHaveCount(0);
  await foot.getByRole('button', { name: 'Zgłoś błąd w zadaniu' }).click();
  await ask.getByRole('button', { name: 'Moja odpowiedź też jest dobra' }).click();
  await expect(ask).toHaveCount(0);
  // Zgłoszone zadanie nie daje się zgłosić drugi raz.
  await expect(foot.locator('.report-sent')).toContainText('Zgłoszone — rodzic to sprawdzi');
  await expect(foot.getByRole('button', { name: 'Zgłoś błąd w zadaniu' })).toHaveCount(0);
  await expect(foot.getByRole('button', { name: /^(Dalej|Zakończ)$/ })).toBeInViewport({ ratio: 1 });
  await snap(page, 'f72-report-sent');
  if (phone) await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  // Rodzic: zgłoszenie stoi na górze panelu, nad każdą zakładką.
  await parentLogin(page);
  const notice = page.getByRole('region', { name: 'Zgłoszone zadania' });
  await expect(notice).toContainText('Zgłoszone zadania (1)');
  await expect(notice).toContainText(question);
  await expect(notice).toContainText('Odpowiedź dziecka też powinna być uznana');
  await expect(notice).toContainText('Kuba');
  await expect(notice).toContainText('Poprawnie w aplikacji');
  await expect(notice).toContainText('Odpowiedź dziecka');
  await snap(page, 'f73-report-parent', true);
  await page.getByRole('button', { name: 'Tematy' }).click();
  await expect(notice).toBeVisible();
  // Liczba zadań w temacie przed wyłączeniem (działy są zwinięte — czytamy tekst bez rozwijania).
  const meta = page.locator('.topic-item', { has: page.getByText(topicTitle, { exact: true }) }).locator('.topic-item-meta');
  const count = async () => Number(((await meta.first().textContent()) ?? '').match(/(\d+) zada/)![1]);
  const before = await count();
  await expect(page.locator('details.disabled-ex')).toHaveCount(0);

  await notice.getByRole('button', { name: 'Wyłącz zadanie' }).click();
  await expect(notice).toHaveCount(0);
  await expect.poll(count).toBe(before - 1);
  const off = page.locator('details.disabled-ex');
  await expect(off.locator('summary')).toContainText('1 zadanie');
  await off.locator('summary').click();
  await expect(off).toContainText(question);
  await snap(page, 'f74-report-disabled', true);
  await off.getByRole('button', { name: 'Włącz z powrotem' }).click();
  await expect(off).toHaveCount(0);
  await expect.poll(count).toBe(before);
  // Zgłoszenie jest już rozpatrzone — nie wraca na górę panelu.
  await expect(notice).toHaveCount(0);
});

test('panel rodzica na telefonie: „Menu” pokazuje wszystkie sekcje naraz, pasek zostaje', async ({ page }) => {
  await onboard(page, 'Kuba', 3);
  await parentLogin(page);
  const menuBtn = page.getByRole('button', { name: 'Menu', exact: true });
  // Na szerokim ekranie sekcje i tak stoją jedna pod drugą w kolumnie po lewej — przycisk „Menu” jest zbędny.
  if (test.info().project.name !== 'phone') {
    await expect(menuBtn).toBeHidden();
    return;
  }
  await page.setViewportSize({ width: 360, height: 740 });
  const bar = page.getByRole('navigation', { name: 'Panel rodzica' });
  await expect(menuBtn).toBeInViewport({ ratio: 1 });
  await snap(page, 'f75-parent-bar');
  await menuBtn.click();
  const menu = page.getByRole('dialog', { name: 'Wszystkie sekcje' });
  await openTopicMore(page);
  for (const name of ['Postępy', 'Plan i sprawdziany', 'Tematy', 'Dodaj z AI / zdjęcia', 'Nagrody', 'Ustawienia', 'Wyjdź z panelu']) {
    await expect(menu.getByRole('button', { name })).toBeInViewport({ ratio: 1 });
  }
  await expect(menu.getByRole('button', { name: 'Postępy' })).toHaveAttribute('aria-current', 'page');
  await snap(page, 'f76-parent-menu');
  await menu.getByRole('button', { name: 'Ustawienia' }).click();
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Ustawienia', exact: true })).toBeVisible();
  // „Menu” stoi w miejscu także po przewinięciu paska, a pasek działa jak dotąd.
  await bar.getByRole('button', { name: 'Ustawienia' }).scrollIntoViewIfNeeded();
  await expect(menuBtn).toBeInViewport({ ratio: 1 });
  await bar.getByRole('button', { name: 'Tematy' }).click();
  await expect(page.getByRole('heading', { name: 'Tematy', exact: true })).toBeVisible();
  // Menu zamyka się też klawiszem Escape i dotknięciem tła.
  await menuBtn.click();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await menuBtn.click();
  await page.mouse.click(180, 700);
  await expect(menu).toHaveCount(0);
  await menuBtn.click();
  await menu.getByRole('button', { name: 'Wyjdź z panelu' }).click();
  await expect(page.getByText('Cześć, Kuba!')).toBeVisible();
});

test('lektury: dział w języku polskim, lekcja ze streszczeniem mieści się na telefonie, plan wydarzeń na stronie powtórki', async ({ page }) => {
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  await onboard(page, 'Zosia', 5);
  await page.locator('.subject-big', { hasText: 'Język polski' }).click();
  await openSubjectMore(page);
  await openUnit(page, 'Lektury');
  const parts = ['bohaterowie', 'wydarzenia', 'omówienie'];
  const topicButton = (part: string) => page.getByRole('button', { name: new RegExp(`Chłopcy z Placu Broni: ${part}`) }).first();
  for (const part of parts) await expect(topicButton(part)).toBeVisible();
  // Działy to nieduże kafelki w dwóch kolumnach: wszystkie widać od razu, nic nie trzeba przesuwać w bok.
  const units = page.getByRole('group', { name: 'Dział' });
  for (const name of ['Gramatyka', 'Ortografia', 'Czytanie', 'Lektury'])
    await expect(units.getByRole('button', { name: new RegExp(`^${name}`) })).toBeInViewport({ ratio: 1 });
  expect(await units.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  if (phone) {
    const a = (await units.getByRole('button', { name: /^Gramatyka/ }).boundingBox())!;
    const b = (await units.getByRole('button', { name: /^Ortografia/ }).boundingBox())!;
    const c = (await units.getByRole('button', { name: /^Czytanie/ }).boundingBox())!;
    expect(Math.abs(a.y - b.y)).toBeLessThan(2); // dwa kafelki w rzędzie
    expect(c.y).toBeGreaterThan(a.y + a.height - 1); // trzeci już w następnym
    expect(a.height).toBeLessThanOrEqual(48); // nieduże
  }
  await snap(page, 'f80-lektury-board', true);

  // Lekcje wszystkich trzech tematów: każda karta (także kolejne części streszczenia) mieści się na ekranie bez przewijania.
  const title = page.locator('.pr-prompt h1');
  const partLabel = page.getByText(/^Część \d+ z \d+$/);
  const overflow = () => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const seen: Record<string, string[]> = {};
  for (const part of parts) {
    await topicButton(part).click();
    await page
      .getByRole('dialog')
      .getByRole('button', { name: /^Poznaj temat/ })
      .click();
    seen[part] = [];
    for (let i = 0; i < 30; i++) {
      if (await page.getByText(/^Sprawdź się: pytanie/).count()) break;
      const name = (await title.innerText()).trim();
      const label = (await partLabel.count()) ? (await partLabel.innerText()).trim() : '';
      seen[part].push(label ? `${name} · ${label}` : name);
      expect(await overflow(), `${part}: karta „${name}” ${label} nie mieści się na ekranie`).toBeLessThanOrEqual(1);
      if (part === 'bohaterowie' && name === 'Chłopcy z Placu Broni' && !label.startsWith('Część 2')) await snap(page, 'f81-lektura-people');
      if (name === 'Streszczenie' && label.startsWith('Część 1')) {
        // Punkty streszczenia są numerowane, a tytuł punktu wyróżniony.
        await expect(page.locator('.lesson-deflist.numbered li').first().locator('b')).toHaveText('Einstand');
        await snap(page, 'f82-lektura-story');
      }
      if (name === 'Streszczenie' && label.startsWith('Część 2')) await snap(page, 'f82b-lektura-story-2');
      if (part === 'omówienie' && name === 'Czego uczy ta książka' && !label.startsWith('Część 2')) await snap(page, 'f83-lektura-values');
      if (name === 'Tak — nie tak' && label.startsWith('Część 1') && part === 'wydarzenia') await snap(page, 'f83b-lektura-pairs');
      await page.getByRole('button', { name: 'Dalej' }).click();
    }
    for (let i = 0; i < 5; i++) {
      await answerAny(page);
      await page.getByRole('button', { name: 'Sprawdź' }).click();
      const last = await page.getByRole('button', { name: 'Kończę lekcję' }).count();
      await page.getByRole('button', { name: /^(Dalej|Kończę lekcję)$/ }).click();
      if (last) break;
    }
    await expect(page.getByRole('heading', { name: 'Lekcja przeczytana!' })).toBeVisible();
    await page.getByRole('button', { name: 'Wróć', exact: true }).click();
    await openUnit(page, 'Lektury');
  }
  for (const part of parts) expect(seen[part][0]).toBe('Najważniejsze');
  expect(seen.bohaterowie.some((c) => c.startsWith('Chłopcy z Placu Broni'))).toBe(true);
  expect(seen.bohaterowie.some((c) => c.startsWith('Czerwone Koszule i dorośli'))).toBe(true);
  expect(seen.wydarzenia.filter((c) => c.startsWith('Streszczenie')).length).toBeGreaterThanOrEqual(4);
  expect(seen.omówienie.some((c) => c.startsWith('Miejsca i pojęcia'))).toBe(true);
  expect(seen.omówienie.some((c) => c.startsWith('Czego uczy ta książka'))).toBe(true);
  for (const part of parts) expect(seen[part].some((c) => c.startsWith('Tak — nie tak'))).toBe(true);

  // Strona powtórki działu: plan wydarzeń (same tytuły punktów streszczenia) i bohaterowie.
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Powtórka: Lektury/ }).click();
  const bookReview = page.locator('.sheet-topic', { has: page.getByRole('heading', { name: 'Chłopcy z Placu Broni: wydarzenia' }) });
  await expect(bookReview.getByRole('heading', { name: 'Plan wydarzeń' })).toBeVisible();
  const plan = bookReview.locator('.sheet-list', { has: page.getByRole('heading', { name: 'Plan wydarzeń' }) }).locator('li');
  await expect(plan).toHaveCount(12);
  await expect(plan.first()).toHaveText('Einstand');
  await expect(plan.last()).toHaveText('Koniec placu');
  const narniaReview = page.locator('.sheet-topic', { has: page.getByRole('heading', { name: 'Lew, czarownica i stara szafa: streszczenie i plan wydarzeń' }) });
  const narniaPlan = narniaReview.locator('.sheet-list', { has: page.getByRole('heading', { name: 'Plan wydarzeń' }) }).locator('li');
  await expect(narniaPlan).toHaveCount(9);
  await expect(narniaPlan.last()).toHaveText('Powrót przez szafę');
  await expect(page.getByRole('heading', { name: 'Czerwone Koszule i dorośli' })).toBeVisible();
  await snap(page, 'f84-lektura-review', true);
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  // Ćwiczenie: pytania jak na kartkówce, z wyjaśnieniem po odpowiedzi.
  await openUnit(page, 'Lektury');
  await topicButton('wydarzenia').click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  await expect(page.locator('.pr-topic')).toContainText('Chłopcy z Placu Broni: wydarzenia');
  await answerAny(page);
  await snap(page, 'f85-lektura-question');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.good, .pr-foot.bad')).toBeVisible();
  await expect(page.locator('.pr-foot .fb-text').first()).not.toBeEmpty();
  // Lektury nie wchodzą do testu na start: dla klasy 5 z polskiego to nadal 8 tematów po 3 pytania.
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();
  await expect(page.getByRole('button', { name: /Test na start/ })).toContainText('24 pytania');
});

test('historia kl. 5: rozdział „Pierwsze cywilizacje”, lekcje mieszczą się na telefonie, powtórka z datami i sprawdzian', async ({ page }) => {
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  await onboard(page, 'Zosia', 5);
  await expect(page.locator('.subject-big', { hasText: 'Historia' })).toBeVisible();
  await snap(page, 'f86-historia-home', true);
  await page.locator('.subject-big', { hasText: 'Historia' }).click();
  await openSubjectMore(page);
  await expect(page.getByRole('group', { name: 'Dział' }).getByRole('button', { name: /^Pierwsze cywilizacje/ })).toBeVisible();
  const topics = [
    'Życie pierwszych ludzi',
    'Miasta-państwa Mezopotamii',
    'W Egipcie faraonów',
    'W starożytnym Izraelu',
    'Cywilizacje Indii i Chin',
    'Od hieroglifów do alfabetu',
    'Pierwsze cywilizacje: daty i pojęcia',
  ];
  const topicButton = (name: string) => page.getByRole('button', { name: new RegExp(name) }).first();
  for (const name of topics) await expect(topicButton(name)).toBeAttached();
  await snap(page, 'f87-historia-board', true);

  // Każda karta lekcji (także druga część długiej listy) mieści się na ekranie bez przewijania; w każdej lekcji są daty.
  const title = page.locator('.pr-prompt h1');
  const partLabel = page.getByText(/^Część \d+ z \d+$/);
  const overflow = () => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  for (const name of topics) {
    await topicButton(name).click();
    await page
      .getByRole('dialog')
      .getByRole('button', { name: /^Poznaj temat/ })
      .click();
    const seen: string[] = [];
    for (let i = 0; i < 30; i++) {
      if (await page.getByText(/^Sprawdź się: pytanie/).count()) break;
      const card = (await title.innerText()).trim();
      const label = (await partLabel.count()) ? (await partLabel.innerText()).trim() : '';
      seen.push(card);
      expect(await overflow(), `${name}: karta „${card}” ${label} nie mieści się na ekranie`).toBeLessThanOrEqual(1);
      if (name === 'W Egipcie faraonów' && card === 'Daty') await snap(page, 'f88-historia-dates');
      if (name === 'W Egipcie faraonów' && card === 'Społeczeństwo Egiptu' && !label.startsWith('Część 2')) await snap(page, 'f88b-historia-society');
      await page.getByRole('button', { name: 'Dalej' }).click();
    }
    expect(seen[0], name).toBe('Najważniejsze');
    expect(
      seen.some((c) => c === 'Daty' || c === 'Oś czasu rozdziału'),
      `${name}: brak dat`,
    ).toBe(true);
    expect(
      seen.some((c) => c.startsWith('Tak — nie tak')),
      name,
    ).toBe(true);
    for (let i = 0; i < 5; i++) {
      expect(await overflow(), `${name}: pytanie kontrolne nie mieści się na ekranie`).toBeLessThanOrEqual(1);
      await answerAny(page);
      await page.getByRole('button', { name: 'Sprawdź' }).click();
      const last = await page.getByRole('button', { name: 'Kończę lekcję' }).count();
      await page.getByRole('button', { name: /^(Dalej|Kończę lekcję)$/ }).click();
      if (last) break;
    }
    await expect(page.getByRole('heading', { name: 'Lekcja przeczytana!' })).toBeVisible();
    await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  }

  // Strona powtórki rozdziału: daty z każdego tematu i oś czasu całego rozdziału.
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Powtórka: Pierwsze cywilizacje/ }).click();
  await expect(page.getByRole('heading', { name: 'Oś czasu rozdziału' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Daty' }).first()).toBeVisible();
  await expect(page.getByText('Panowanie Hammurabiego — szczyt potęgi Babilonii.')).toBeVisible();
  await snap(page, 'f89-historia-review', true);
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  // Sprawdzian z całego rozdziału: z oceną na końcu.
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Sprawdzian: Pierwsze cywilizacje/ }).click();
  const dlg = page.getByRole('dialog', { name: 'Sprawdzian' });
  await openTopicMore(page);
  await expect(dlg.locator('input[type=checkbox]:checked')).toHaveCount(topics.length);
  await dlg.getByRole('button', { name: 'Zaczynam sprawdzian' }).click();
  await expect(page.locator('.pr-topic')).toContainText('Sprawdzian: Historia, Pierwsze cywilizacje');
  // Uwaga o pierwszej odpowiedzi stoi w stopce obok „Sprawdź”, nie nad pytaniem.
  await expect(page.locator('.pr-foot .exam-note')).toBeVisible();
  expect(await overflow(), 'pierwsze pytanie sprawdzianu nie mieści się nad stopką').toBeLessThanOrEqual(1);
  await snap(page, 'f90-historia-question');
  await runExam(page);
  await expect(page.locator('.summary')).toBeVisible();
});

test('angielski kl. 3: Unit 1 z „Kids Can! 3” — lekcje mieszczą się na telefonie, dyktando słówek i sprawdzian z rozdziału', async ({ page }) => {
  const phone = test.info().project.name === 'phone';
  if (phone) await page.setViewportSize({ width: 360, height: 740 });
  await onboard(page, 'Tymek', 3);
  await page.locator('.subject-big', { hasText: 'Angielski' }).click();
  await openSubjectMore(page);
  await expect(page.getByRole('group', { name: 'Dział' }).getByRole('button', { name: /^Unit 1/ })).toBeVisible();
  const topics = ['Sporty i miejsca', 'Joga: polecenia', 'Pisownia słówek', "I play… / I don't play…", 'Do you play…? Yes, I do.'];
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const topicButton = (name: string) => page.getByRole('button', { name: new RegExp(esc(name)) }).first();
  for (const name of topics) await expect(topicButton(name)).toBeAttached();
  await snap(page, 'f91-ang3-board', true);

  // Lekcje: każda karta mieści się na ekranie bez przewijania; słówka są na kartach-listach.
  const title = page.locator('.pr-prompt h1');
  const overflow = () => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  for (const name of topics) {
    await topicButton(name).click();
    await page
      .getByRole('dialog')
      .getByRole('button', { name: /^Poznaj temat/ })
      .click();
    const seen: string[] = [];
    for (let i = 0; i < 30; i++) {
      if (await page.getByText(/^Sprawdź się: pytanie/).count()) break;
      const card = (await title.innerText()).trim();
      seen.push(card);
      expect(await overflow(), `${name}: karta „${card}” nie mieści się na ekranie`).toBeLessThanOrEqual(1);
      if (name === 'Sporty i miejsca' && card === 'Miejsca') await snap(page, 'f92-ang3-places');
      await page.getByRole('button', { name: 'Dalej' }).click();
    }
    expect(seen[0], name).toBe('Najważniejsze');
    expect(
      seen.some((c) => c.startsWith('Tak — nie tak')),
      name,
    ).toBe(true);
    for (let i = 0; i < 5; i++) {
      expect(await overflow(), `${name}: pytanie kontrolne nie mieści się na ekranie`).toBeLessThanOrEqual(1);
      await answerAny(page);
      await page.getByRole('button', { name: 'Sprawdź' }).click();
      const last = await page.getByRole('button', { name: 'Kończę lekcję' }).count();
      await page.getByRole('button', { name: /^(Dalej|Kończę lekcję)$/ }).click();
      if (last) break;
    }
    await expect(page.getByRole('heading', { name: 'Lekcja przeczytana!' })).toBeVisible();
    await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  }

  // Pisownia: dyktando — dziecko słyszy zdanie i wpisuje słówko; poprawna pisownia jest zaliczona.
  await topicButton('Pisownia słówek').click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /^Ćwicz/ })
    .click();
  for (let i = 0; i < 40 && !(await page.locator('.dictation-text').count()); i++) {
    // Seria bez dyktanda (mało prawdopodobne) — zaczynamy jeszcze raz.
    if (await page.locator('.summary').count()) {
      await page.getByRole('button', { name: /Jeszcze raz/ }).click();
      continue;
    }
    await answerAny(page);
    await page.getByRole('button', { name: 'Sprawdź' }).click();
    await page.getByRole('button', { name: /^(Dalej|Zakończ)$/ }).click();
  }
  const sentence = (await page.locator('.dictation-text').innerText()).replace(/\s+/g, ' ').trim();
  const answers: Record<string, string> = {
    'We go .': 'swimming',
    'I go .': 'running',
    'I play .': 'basketball',
    'We play .': 'football',
    'I do .': 'gymnastics',
    'This is a .': 'gym',
    'This is a swimming .': 'pool',
    'This is a running .': 'track',
    'This is a football .': 'pitch',
    'This is a basketball .': 'court',
    'Please sit on the .': 'floor',
    'Now bend to the .': 'right',
  };
  expect(answers[sentence], `nieznane zdanie dyktanda: ${sentence}`).toBeTruthy();
  await page.locator('.dictation-text .gap').fill(answers[sentence]);
  await snap(page, 'f93-ang3-dictation');
  await page.getByRole('button', { name: 'Sprawdź' }).click();
  await expect(page.locator('.pr-foot.good')).toBeVisible();
  await page.getByRole('button', { name: 'Zakończ ćwiczenie' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Skończ' }).click();

  // Powtórka i sprawdzian z całego rozdziału.
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Powtórka: Unit 1/ }).click();
  await expect(page.getByRole('heading', { name: 'Miejsca', exact: true })).toBeVisible();
  await expect(page.getByText('boisko do koszykówki').first()).toBeVisible();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();
  await openSubjectMore(page);
  await page.getByRole('button', { name: /^Sprawdzian: Unit 1/ }).click();
  const dlg = page.getByRole('dialog', { name: 'Sprawdzian' });
  await openTopicMore(page);
  // Domyślnie zaznaczone są tematy już ćwiczone (tu: pisownia) — zaznaczamy cały rozdział.
  const boxes = dlg.locator('input[type=checkbox]');
  await expect(boxes).toHaveCount(topics.length);
  for (let i = 0; i < topics.length; i++) if (!(await boxes.nth(i).isChecked())) await boxes.nth(i).click();
  await dlg.getByRole('button', { name: 'Zaczynam sprawdzian' }).click();
  await expect(page.locator('.pr-topic')).toContainText('Sprawdzian: Angielski, Unit 1');
  expect(await overflow(), 'pierwsze pytanie sprawdzianu nie mieści się nad stopką').toBeLessThanOrEqual(1);
  await runExam(page);
  await expect(page.locator('.summary')).toBeVisible();
  await snap(page, 'f94-ang3-summary');
});

test('angielski kl. 3: Unit 2 — ściąga, fiszka i pisownia w sprawdzianie', async ({ page }) => {
  if (test.info().project.name === 'phone') await page.setViewportSize({ width: 360, height: 740 });
  await onboard(page, 'Uczeń', 3);
  await page.locator('.subject-big', { hasText: 'Angielski' }).click();
  await openUnit(page, 'Unit 2');
  const panel = page.getByRole('region', { name: 'Pomoc w nauce Unit 2' });
  await panel.getByText('Powtórz z fiszkami', { exact: true }).click();
  await panel.getByRole('button', { name: 'Pokaż odpowiedź' }).click();
  await expect(panel.getByRole('status')).toHaveText('leopard');

  await panel.getByRole('button', { name: 'Ściąga Unit 2' }).click();
  await expect(page.getByRole('heading', { name: 'Słownictwo ze strony 22' })).toBeVisible();
  await expect(page.getByText('No, it hasn’t.', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Wróć', exact: true }).click();

  await panel.getByRole('button', { name: 'Sprawdzian B · 24 pytania' }).click();
  await expect(page.getByText('Pytanie 1 z 24')).toBeVisible();
  for (let i = 0; i < 24; i++) {
    if (await page.getByRole('heading', { name: 'Zapisz z pamięci: „szop pracz”.', exact: true }).count()) {
      await page.locator('input.gap').fill('racoon');
      await page.getByRole('button', { name: 'Sprawdź', exact: true }).click();
      await expect(page.locator('.pr-foot.bad')).toContainText('raccoon');
      return;
    }
    await answerAny(page);
    await page.getByRole('button', { name: 'Sprawdź', exact: true }).click();
    await expect(page.locator('.pr-foot[role="status"]')).toBeVisible();
    await page.waitForTimeout(750);
    await page.getByRole('button', { name: 'Dalej', exact: true }).click();
  }
  throw new Error('W wariancie B zabrakło pytania o pisownię raccoon.');
});
