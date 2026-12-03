import { test, expect } from "@playwright/test";
import { stubAnalytics, waitForScrollToSettle } from "./helpers";

const ANCHORS = [
  { label: "Services", id: "services" },
  { label: "Work", id: "work" },
  { label: "Pricing", id: "pricing" },
];

test.describe("desktop navbar", () => {
  test.skip(({ isMobile }) => Boolean(isMobile), "desktop nav only");

  for (const anchor of ANCHORS) {
    // Regression test for the anchor offset bug: the section used to land
    // under the fixed navbar with its eyebrow cut off.
    test(`${anchor.label} from /about scrolls clear of the navbar`, async ({
      page,
    }) => {
      await stubAnalytics(page);
      await page.goto("/about");

      await page
        .locator("nav")
        .getByRole("link", { name: anchor.label, exact: true })
        .click();

      await page.waitForURL(new RegExp(`#${anchor.id}$`));
      await waitForScrollToSettle(page);

      const eyebrow = page.locator(`#${anchor.id} .section-label`).first();
      await expect(eyebrow).toBeVisible();

      const navBox = await page.locator("nav").first().boundingBox();
      const eyebrowBox = await eyebrow.boundingBox();
      expect(navBox).not.toBeNull();
      expect(eyebrowBox).not.toBeNull();

      // The whole eyebrow must sit below the navbar, not behind it.
      expect(eyebrowBox!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height);
    });
  }
});

test.describe("mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("covers the viewport when scrolled, expands services, closes on Escape", async ({
    page,
  }) => {
    await stubAnalytics(page);
    await page.goto("/");

    // Scrolling is what triggers the navbar's backdrop-filter, which used to
    // size this panel to the navbar instead of the viewport.
    await page.evaluate(() => window.scrollTo(0, 800));
    await waitForScrollToSettle(page);

    await page.getByRole("button", { name: "Open menu" }).click();

    const panel = page.getByRole("dialog", { name: "Site menu" });
    await expect(panel).toBeVisible();

    // Measured from inside the page rather than against the configured
    // viewport size: Chromium's mobile emulation reports a layout viewport a
    // scrollbar wider than the configured one. With the old bug this panel
    // was the height of the navbar, so these bounds are what matters.
    const box = await panel.boundingBox();
    expect(box).not.toBeNull();
    const view = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    }));
    expect(box!.x).toBeLessThanOrEqual(1);
    expect(box!.y).toBeLessThanOrEqual(1);
    expect(box!.width).toBeGreaterThanOrEqual(view.width - 1);
    expect(box!.height).toBeGreaterThanOrEqual(view.height - 1);

    const services = panel.getByRole("button", { name: "Services" });
    await expect(services).toHaveAttribute("aria-expanded", "false");
    await services.click();
    await expect(services).toHaveAttribute("aria-expanded", "true");
    await expect(
      panel.getByRole("link", { name: "Testing and QA" })
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  });
});
