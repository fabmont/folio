import { expect, test } from '@playwright/test';

test('starts with the system theme on each visit and keeps manual selection during navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Dark', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Light', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('link', { name: 'Resume', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Dark', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('switches the homepage language in place and defaults to English on reload', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('button', { name: 'Português', exact: true }).click();

  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { name: 'Projetos selecionados' })).toBeVisible();

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible();
});

test('opens a single contribution by keyboard and keeps it open when switching languages', async ({ page }) => {
  await page.goto('/');
  const work = page.getByRole('region', { name: 'Selected work' });
  const appen = work.getByRole('button', { name: /Appen/ });
  const cornershop = work.getByRole('button', { name: /Cornershop/ });

  await expect(work.getByRole('button', { expanded: false })).toHaveCount(3);
  await appen.focus();
  await page.keyboard.press('Enter');
  await expect(appen).toHaveAttribute('aria-expanded', 'true');
  await expect(appen).toBeFocused();
  await expect(work.getByText(/reusable React components/i)).toBeVisible();

  await cornershop.click();
  await expect(appen).toHaveAttribute('aria-expanded', 'false');
  await expect(cornershop).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('button', { name: 'Português', exact: true }).click();

  const translatedWork = page.getByRole('region', { name: 'Projetos selecionados' });
  const translatedProject = translatedWork.getByRole('button', { name: /Cornershop/ });
  await expect(translatedProject).toHaveAttribute('aria-expanded', 'true');
  await expect(translatedWork.getByText(/equipe de Inventário/i)).toBeVisible();
  await translatedProject.click();
  await expect(translatedWork.getByRole('button', { expanded: false })).toHaveCount(3);
});

test('reads an existing Markdown post while keeping the selected site language', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Português', exact: true }).click();
  await page.getByRole('link', { name: 'Textos', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Textos' })).toBeVisible();

  await page.getByRole('link', { name: 'Introducing my blog page' }).click();
  await expect(page).toHaveURL('/blog/introducing-my-blog-page');
  await expect(page.getByRole('heading', { name: 'Hello, world!' })).toBeVisible();
  await expect(page.getByRole('article').getByText(/I am pretty happy to announce/)).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/images\.unsplash\.com\//);
  await expect(page.getByRole('article')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('link', { name: 'Todos os textos' })).toBeVisible();
});

test('downloads a different résumé PDF for each language', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Resume', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible();

  const english = page.getByRole('link', { name: 'Download English PDF' });
  const englishEvent = page.waitForEvent('download');
  await english.click();
  expect((await englishEvent).suggestedFilename()).toBe('fabricio-monteiro-en.pdf');

  await page.getByRole('button', { name: 'Português', exact: true }).click();
  await expect(page).toHaveURL('/resume');
  await expect(page.getByRole('heading', { name: 'Experiência' })).toBeVisible();
  const portuguese = page.getByRole('link', { name: 'Baixar PDF em português' });
  const portugueseEvent = page.waitForEvent('download');
  await portuguese.click();
  expect((await portugueseEvent).suggestedFilename()).toBe('fabricio-monteiro-pt-br.pdf');
});

test('opens work inline on a phone with reduced motion and keeps the reading position', async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });

  try {
    await page.goto('/#work');
    const project = page.getByRole('button', { name: /Flieber product rebuild/ });
    await project.tap();
    const contribution = page.getByText(/I led frontend architecture decisions/);
    await expect(contribution).toBeInViewport();
    const row = await project.boundingBox();
    const note = await contribution.boundingBox();
    expect(note.y).toBeGreaterThan(row.y + row.height);

    await contribution.evaluate((element) => {
      window.scrollBy({ top: element.getBoundingClientRect().top - window.innerHeight + 50 });
    });
    const beforeSwitch = await contribution.boundingBox();
    // Tap the visible sticky control without Playwright scrolling it into view first.
    const languageButton = await page.getByRole('button', { name: 'Português', exact: true }).boundingBox();
    await page.touchscreen.tap(languageButton.x + languageButton.width / 2, languageButton.y + languageButton.height / 2);
    await expect(page).toHaveURL('/#work');
    const translatedNote = page.getByText(/Liderei decisões de arquitetura frontend na reconstrução/);
    await expect(translatedNote).toBeInViewport();
    const afterSwitch = await translatedNote.boundingBox();
    expect(Math.abs(afterSwitch.y - beforeSwitch.y)).toBeLessThanOrEqual(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  } finally {
    await page.close();
  }
});
