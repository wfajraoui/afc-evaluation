import { test, expect, login, fits } from './helpers';
test('private routes, no public registration, logout', async ({ page }) => {
  await page.goto('/admin/team');
  await expect(page.getByText('Inscription sur invitation uniquement.')).toBeVisible();
  await fits(page);
  await login(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByText('Déconnexion').click();
  await expect(page).toHaveURL(/\/auth$/);
});
test('owner can delegate and restore sole access', async ({ page }, info) => {
  await login(page);
  await page.getByRole('link', { name: /Équipe/ }).click();
  const sole = page.getByText(/seul administrateur/);
  await expect(sole).toBeVisible();
  if (process.env.PULSE_CAPTURE)
    await page.screenshot({ path: 'tests/.artifacts/team-' + info.project.name + '.png' });
  await fits(page);
  await page.getByLabel('Rechercher', { exact: true }).fill('coach@');
  const row = page.locator('article').filter({ hasText: 'coach@example.org' });
  for (const role of ['Administrateur', 'Coach']) {
    await row.locator('.ant-select-selector').click();
    await page
      .locator('.ant-select-dropdown:visible .ant-select-item-option-content')
      .filter({ hasText: role })
      .click({ timeout: 3000 });
    await page.getByRole('button', { name: 'Confirmer' }).click();
    await expect(row.locator('.ant-tag')).toHaveText(role);
    await page.reload();
    await expect(row.locator('.ant-tag')).toHaveText(role);
  }
  await expect(sole).toBeVisible();
});
for (const role of ['member', 'coach'])
  test(role + ' cannot reach administration', async ({ page }) => {
    await login(page, role);
    await page.goto('/admin/grades');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText('Inviter')).toHaveCount(role === 'coach' ? 1 : 0);
    await expect(page.getByText('Ajouter un candidat')).toHaveCount(role === 'coach' ? 1 : 0);
  });
