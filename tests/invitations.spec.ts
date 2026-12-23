import { test, expect, login, fits } from './helpers';
test('coach invites a member, registration is single-use', async ({ page }, info) => {
  await login(page, 'coach');
  await page.getByText('Inviter', { exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Rôle', { exact: true })).toHaveCount(0);
  await dialog.getByText('Créer le lien').click();
  await expect(dialog.getByText(/obligatoire/)).toBeVisible();
  const email = 'invite-' + info.project.name + '@example.org';
  await dialog.getByLabel('Adresse e-mail').fill(email);
  await dialog.getByText('Créer le lien').click();
  const link = dialog.locator('.ant-typography');
  await expect(link).toContainText('/auth#invite=');
  await fits(page);
  const url = (await link.innerText()).trim();
  expect(url).toMatch(/^http:\/\/127\.0\.0\.1:43825\/auth#invite=[a-f0-9]{64}$/);
  for (let i = 0; i < 2; i++) {
    await page.goto(url);
    await page.getByLabel('Email', { exact: true }).fill(email);
    await page.getByLabel('Mot de passe', { exact: true }).fill('only-for-this-test');
    await page.getByText("S'inscrire").click();
    if (!i) {
      await expect(page.getByRole('heading', { name: /Candidats/ })).toBeVisible();
      await expect(page.getByText('Inviter')).toHaveCount(0);
    } else await expect(page.getByText(/Invitation invalide/)).toBeVisible();
  }
});
test('administrator revokes an unused invitation', async ({ page }, info) => {
  await login(page);
  await page.getByRole('link', { name: /Équipe/ }).click();
  await page.getByText('Inviter', { exact: true }).click();
  const email = 'revoke-' + info.project.name + '@example.org';
  await page.getByLabel('Adresse e-mail').fill(email);
  await page.getByText('Créer le lien').click();
  await expect(page.getByText(/48 heures/)).toBeVisible();
  await page.getByRole('button', { name: 'Terminer' }).click();
  const row = page.locator('article').filter({ hasText: email });
  await row.getByText('Révoquer').click();
  await page.locator('.ant-modal-confirm').getByRole('button', { name: 'Révoquer' }).click();
  await expect(row).toHaveCount(0);
});
