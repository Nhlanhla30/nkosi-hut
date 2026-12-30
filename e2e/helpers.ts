import { expect, type Page } from "@playwright/test";

// Vercel Web Analytics fetches /_vercel/insights/script.js, an endpoint that
// only exists when the site is served by Vercel. Under "next start" it 404s
// and logs a console error that has nothing to do with the code under test,
// so it is stubbed rather than filtered out of the console assertions: a real
// failure of any other request still fails those tests.
export async function stubAnalytics(page: Page) {
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "",
    })
  );
}

// Smooth scrolling means an anchor jump keeps moving after navigation has
// resolved, so measurements have to wait for the scroll position to hold.
export async function waitForScrollToSettle(page: Page) {
  let previous = -1;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const current = await page.evaluate(() => Math.round(window.scrollY));
    if (current === previous) {
      return;
    }
    previous = current;
    await page.waitForTimeout(100);
  }
}

// Radio and checkbox inputs in the brief are visually hidden behind their
// cards. Click the card, which is the label wrapping the input, rather than
// forcing a click on the input: force bypasses Playwright's stability check,
// and steps animate in, so a forced click can land while the row is still
// moving and silently fail to toggle anything.
async function clickCard(page: Page, inputSelector: string) {
  const input = page.locator(inputSelector);
  await page.locator(`label:has(> ${inputSelector})`).click();
  await expect(input).toBeChecked();
}

export async function choose(page: Page, name: string, value: string) {
  await clickCard(page, `input[name="${name}"][value="${value}"]`);
}

// For the consent checkbox, which has no value attribute.
export async function tick(page: Page, name: string) {
  await clickCard(page, `input[name="${name}"]`);
}

// The brief seeds its first answer from ?service= and ?package= in an effect
// that runs after mount, so clicking Next before it lands fails validation
// and silently leaves the flow on step one. Every test that walks the brief
// waits on the seeded answer first.
export async function waitForPreselectedType(page: Page, value: string) {
  await expect(
    page.locator(`input[name="projectType"][value="${value}"]`)
  ).toBeChecked();
}
