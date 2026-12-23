import { test, expect, login, fits } from './helpers';
test('failed assessment load never presents an empty writable form', async ({ page }) => {
  await login(page, 'coach');
  await page.route('**/api/v1/fighters/*', (route) =>
    route.fulfill({ json: { firstName: 'Test', lastName: 'Local' } }),
  );
  await page.route('**/api/v1/evaluations/fighter/*', (route) =>
    route.fulfill({ status: 503, json: {} }),
  );
  await page.goto('/evaluation/000000000000000000000000');
  await expect(page.getByText('Impossible de charger la fiche.')).toBeVisible({ timeout: 15000 });
  await expect(page.getByRole('button', { name: 'Enregistrer' })).toHaveCount(0);
  await page.unroute('**/api/v1/evaluations/fighter/*');
  await page.getByText('Réessayer').click();
  await expect(page.getByText('Nouvelle évaluation')).toBeVisible();
});
test('small screen and invalid data', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await login(page);
  await fits(page);
  await page.getByText('Ajouter un candidat').click();
  await page.getByText('Enregistrer', { exact: true }).click();
  await expect(page.getByText('Champ obligatoire').first()).toBeVisible();
  const modal = page.getByRole('dialog');
  expect(await modal.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
  await modal
    .locator('input[type=file]')
    .setInputFiles({ name: 'text.txt', mimeType: 'text/plain', buffer: Buffer.from('test') });
  await expect(page.getByText(/JPG ou PNG/)).toBeVisible();
});
test('unauthenticated requests cannot read candidate photos or the team', async ({ request }) => {
  for (const endpoint of [
    'fighters/000000000000000000000000/photo',
    'auth/team',
    'fighters',
    'evaluations',
  ]) {
    expect((await request.get('/api/v1/' + endpoint)).status()).toBe(401);
  }
});

test('guide is readable and every chapter link resolves', async ({ page }) => {
  await login(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('link', { name: /Guide d’utilisation/ })).toHaveAttribute(
    'href',
    '/guide.html',
  );
  await page.goto('/guide.html');
  await expect(page.getByRole('heading', { name: 'Guide d’utilisation' })).toBeVisible();
  await expect(page.locator('nav a')).toHaveCount(7);
  for (const link of await page.locator('nav a').all()) {
    const hash = await link.getAttribute('href');
    await expect(page.locator(hash!)).toHaveCount(1);
  }
  await fits(page);
});
