import { test as base, expect, type Page } from '@playwright/test';
export { expect };
export const test = base.extend<{ clean: void }>({
  clean: [
    async ({ page }, use) => {
      await page.context().route('**/*', (route) => {
        const url = new URL(route.request().url());
        return url.origin === 'http://127.0.0.1:43825' || ['blob:', 'data:'].includes(url.protocol)
          ? route.continue()
          : route.abort();
      });
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      await use();
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});
export async function login(page: Page, role = 'admin') {
  await page.goto('/auth');
  await page.getByLabel('Email', { exact: true }).fill(role + '@example.org');
  await page.getByLabel('Mot de passe', { exact: true }).fill('test-only-pulse');
  await page.getByText('Se connecter').click();
  await expect(page.getByRole('heading', { name: /Candidats/ })).toBeVisible();
}
export async function fits(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(1);
}
export async function choose(page: Page, label: string, value: string) {
  const field = page.locator('.ant-form-item').filter({ has: page.getByText(label, { exact: true }) });
  await field.locator('.ant-select-selector').click({ timeout: 3500 });
  await page
    .locator('.ant-select-dropdown:visible .ant-select-item-option-content')
    .filter({ hasText: value })
    .first()
    .click({ timeout: 3500 });
}
