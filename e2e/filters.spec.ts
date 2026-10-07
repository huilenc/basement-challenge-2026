import { expect, test } from "@playwright/test";

const filters = '[role="group"] button';
const cards = "main ul.grid > li";

test("a category filter is kept in the address and survives a reload", async ({ page }) => {
  await page.goto("/blog");
  const all = await page.locator(cards).count();

  const filter = page.locator(filters).nth(1);
  await filter.click();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/[?&]category=[^&]+/);

  // Counted after the reload, where nothing is animating. Right after a click,
  // the cards that are leaving are still in the page while they fade out.
  await page.reload();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  const filtered = await page.locator(cards).count();
  expect(filtered).toBeLessThanOrEqual(all);

  // The same filter gives the same posts without a reload. `toHaveCount` waits
  // for the cards that are leaving to be gone.
  await page.locator(filters).first().click();
  await expect(page.locator(cards)).toHaveCount(all);
  await filter.click();
  await expect(page.locator(cards)).toHaveCount(filtered);
});

test("the back button undoes a category filter", async ({ page }) => {
  await page.goto("/blog");
  const all = page.locator(filters).first();

  await page.locator(filters).nth(1).click();
  await expect(all).toHaveAttribute("aria-pressed", "false");

  await page.goBack();
  await expect(all).toHaveAttribute("aria-pressed", "true");
  await expect(page).not.toHaveURL(/category=/);
});

test("an unknown category shows every post", async ({ page }) => {
  await page.goto("/blog?category=does-not-exist");
  await expect(page.locator(filters).first()).toHaveAttribute("aria-pressed", "true");
});
