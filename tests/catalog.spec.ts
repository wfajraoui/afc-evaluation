import { test, expect, login, fits } from './helpers';
for (const kind of ['grades', 'competitors', 'weight-categories']) {
  test('add, rename and delete unused ' + kind, async ({ page }, info) => {
    await login(page);
    await page.goto('/admin/' + kind);
    const name = kind + '-' + info.project.name;
    const add = page.getByRole('button', { name: 'Ajouter', exact: true });
    const field = page.getByRole('textbox').first();
    await field.fill('   ');
    await expect(add).toBeDisabled();
    await field.fill(name);
    await add.click();
    const row = page.locator('article').filter({ hasText: name });
    await expect(row).toBeVisible();
    await field.fill(name.toUpperCase());
    await expect(add).toBeDisabled();
    await row.getByText('Modifier').click();
    await field.fill(name + ' modifié');
    await page.getByRole('button', { name: 'Enregistrer' }).click();
    await expect(row).toContainText('modifié');
    await fits(page);
    await row.getByText('Supprimer').click();
    await page.locator('.ant-popconfirm').getByRole('button', { name: 'Supprimer' }).click();
    await expect(row).toHaveCount(0);
  });
}
