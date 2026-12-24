import { test, expect, login, fits } from './helpers';

test('owner can preview each role and return', async ({ page }) => {
  await login(page);
  for (const role of ['Membre', 'Coach', 'Administrateur']) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.getByText('Voir comme · ' + role).click();
    const banner = page.getByText(role + ' · Lecture seule');
    await expect(banner).toBeVisible();
    await page.reload();
    await expect(banner).toBeVisible();
    await fits(page);
    await expect(page.getByText('Inviter')).toHaveCount(role === 'Membre' ? 0 : 1);
    await expect(page.getByRole('link', { name: /Équipe/ })).toHaveCount(
      role === 'Administrateur' ? 1 : 0,
    );
  }
  await page.getByText('Quitter l’aperçu').click();
  await expect(page.getByText(/Lecture seule/)).toHaveCount(0);
  await page.getByRole('link', { name: /Équipe/ }).click();
  await expect(page.getByText(/seul administrateur/)).toBeVisible();
});
