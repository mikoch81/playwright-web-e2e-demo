import { expect, test } from '@playwright/test';

test.describe('Banking-like shop flows', () => {
  test('shows an error for invalid login', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Login').fill('invalid');
    await page.getByLabel('Haslo').fill('wrong-pass');
    await page.getByRole('button', { name: 'Zaloguj' }).click();

    await expect(page.getByText('Nieprawidlowe dane logowania')).toBeVisible();
    await expect(page.locator('#shop-card')).toBeHidden();
  });

  test('allows happy path checkout', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Login').fill('user');
    await page.getByLabel('Haslo').fill('secret123');
    await page.getByRole('button', { name: 'Zaloguj' }).click();

    await expect(page.locator('#shop-card')).toBeVisible();
    await expect(page.locator('#checkout-card')).toBeVisible();

    await page.getByRole('button', { name: 'Dodaj zestaw do koszyka' }).click();
    await expect(page.getByText('Elementy w koszyku: 1')).toBeVisible();

    await page.getByRole('button', { name: 'Zaplac' }).click();
    await expect(page.getByText('Platnosc zakonczona sukcesem')).toBeVisible();
  });

  test('blocks payment when cart is empty', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Login').fill('user');
    await page.getByLabel('Haslo').fill('secret123');
    await page.getByRole('button', { name: 'Zaloguj' }).click();

    await page.getByRole('button', { name: 'Zaplac' }).click();
    await expect(page.getByText('Dodaj produkt do koszyka przed platnoscia')).toBeVisible();
  });
});
