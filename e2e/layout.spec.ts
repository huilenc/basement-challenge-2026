import { expect, test, type Page } from "@playwright/test";

// From a small phone to a wide desktop, with the widths around each breakpoint.
const WIDTHS = [320, 390, 520, 640, 768, 820, 900, 1023, 1024, 1100, 1280, 1920];

/**
 * Elements that stick out of the viewport sideways, ignoring the ones an
 * ancestor clips or scrolls on purpose (filter row, related posts, footer wordmark).
 */
async function overflowingElements(page: Page) {
  return page.evaluate(() => {
    const pageWidth = document.documentElement.clientWidth;
    const found: string[] = [];

    for (const element of document.querySelectorAll("body *")) {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      let clipped = false;
      for (let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
        if (getComputedStyle(parent).overflowX !== "visible") {
          clipped = true;
          break;
        }
      }
      if (clipped) continue;

      if (rect.right > pageWidth + 1 || rect.left < -1) {
        found.push(`${element.tagName.toLowerCase()} [${Math.round(rect.left)}..${Math.round(rect.right)}]`);
      }
    }

    return found;
  });
}

async function expectNoSidewaysOverflow(page: Page, path: string) {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, `${path} scrolls sideways at ${width}px`).toBeLessThanOrEqual(width);
    expect(await overflowingElements(page), `${path} at ${width}px`).toEqual([]);
  }
}

test("blog page never overflows sideways", async ({ page }) => {
  await expectNoSidewaysOverflow(page, "/blog");
});

test("post page never overflows sideways", async ({ page }) => {
  await page.goto("/blog");
  const postPath = await page.locator("main a[href^='/blog/']").first().getAttribute("href");
  expect(postPath).toBeTruthy();

  await expectNoSidewaysOverflow(page, postPath!);
});
