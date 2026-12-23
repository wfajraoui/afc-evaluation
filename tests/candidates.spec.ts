import { test, expect, login, fits, choose } from './helpers';
test('catalogs, candidate, search, assessment and read-only review', async ({ page }, info) => {
  const suffix = info.project.name;
  const values = ['Grade ' + suffix, 'Club ' + suffix, 'Poids ' + suffix];
  await login(page);
  for (const [index, path] of ['grades', 'competitors', 'weight-categories'].entries()) {
    await page.goto('/admin/' + path);
    await page.getByLabel('Nouveau nom').fill(values[index]);
    await page.getByRole('button', { name: 'Ajouter' }).click();
    await expect(page.getByText(values[index], { exact: true })).toBeVisible();
    await fits(page);
  }
  await page.goto('/');
  await page.getByText('Ajouter un candidat').click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[type=file]').setInputFiles({
    name: 'portrait.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
      'base64',
    ),
  });
  await dialog.getByLabel('Prénom', { exact: true }).fill('Camille');
  await dialog.getByLabel('Nom', { exact: true }).fill(suffix);
  await dialog.getByLabel('Date de naissance').fill('1999-02-10');
  await choose(page, 'Sexe', 'masculin');
  for (const [i, label] of ['Grade', 'Compétiteur', 'Catégorie de poids'].entries())
    await choose(page, label, values[i]);
  await fits(page);
  await dialog.getByText('Enregistrer').click();
  const card = page.locator('article').filter({ hasText: 'Camille ' + suffix });
  await expect(card).toBeVisible();
  await expect(card.locator('img[src^=blob]')).toBeVisible();
  await expect(card).toContainText('10/02/1999');
  await card.getByText('Modifier').click();
  await dialog.getByRole('switch').click();
  await dialog.getByText('Enregistrer').click();
  await expect(card).toContainText('Documents à jour');
  await page.getByLabel('Recherche', { exact: true }).fill('[');
  await page.getByText('Rechercher', { exact: true }).click();
  await expect(page.getByText('Aucun résultat')).toBeVisible();
  await page.getByText('Tout afficher').click();
  await card.getByText('Évaluer').click();
  const boxing = page.locator('.criterion').first();
  await expect(boxing).toContainText('Boxe');
  if (process.env.PULSE_CAPTURE) await page.screenshot({ path: info.outputPath('assessment.png') });
  await fits(page);
  await boxing.getByText('en cours', { exact: true }).click();
  await boxing.getByRole('textbox').fill('Garde haute');
  page.once('dialog', (dialog) => dialog.dismiss());
  await page.getByText('← Candidats').click();
  await expect(boxing.getByRole('textbox')).toHaveValue('Garde haute');
  await page.route(
    '**/api/v1/evaluations',
    (route) => route.fulfill({ status: 503, json: { message: 'unavailable' } }),
    { times: 1 },
  );
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page.getByText(/Échec de l’enregistrement/)).toBeVisible();
  await expect(boxing.getByRole('textbox')).toHaveValue('Garde haute');
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Enregistrée');
  await page.reload();
  await expect(boxing.getByRole('textbox')).toHaveValue('Garde haute');
  await boxing.getByText('acquis', { exact: true }).click();
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Enregistrée');
  const url = page.url();
  await page.goto('/admin/grades');
  await page.locator('article').filter({ hasText: values[0] }).getByText('Supprimer').click();
  await page.locator('.ant-popconfirm').getByRole('button', { name: 'Supprimer' }).click();
  await expect(page.getByText(/Opération impossible/)).toBeVisible();
  await login(page, 'member');
  await page.goto(url);
  await expect(boxing.getByRole('radio', { name: 'acquis', exact: true })).toBeChecked();
  await expect(boxing.getByRole('textbox')).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Enregistrer' })).toHaveCount(0);
});
