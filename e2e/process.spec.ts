import { test, expect } from "@playwright/test";
import { stubAnalytics } from "./helpers";

// The desktop pipeline and the mobile rail are both in the DOM, with the
// other hidden by a breakpoint. ":visible" picks whichever one this project
// is actually rendering, so one test covers both layouts.
const STAGES = ["Plan", "Build", "Test", "Deploy", "Monitor"];

test("how we ship is an interactive pipeline with no stage numerals", async ({
  page,
}) => {
  await stubAnalytics(page);
  await page.goto("/");

  const section = page.locator("#process");
  await expect(section).toBeVisible();

  const controls = section.locator("[data-stage]:visible");
  await expect(controls).toHaveCount(5);
  for (const stage of STAGES) {
    await expect(section.locator(`[data-stage="${stage}"]:visible`)).toBeVisible();
  }

  // Both layouts are in the DOM with one hidden by a breakpoint, so assert
  // inside the panel this project is actually showing. A bare .first() picks
  // the hidden desktop copy when the mobile layout is the live one.
  const panel = section.locator("[data-ship-panel]:visible");

  // Selecting a stage shows that stage's artifact. Clicking also stops the
  // auto-advance, so the assertion cannot be raced by a timer.
  await section.locator('[data-stage="Test"]:visible').click();
  await expect(panel.getByText("Homepage loads")).toBeVisible();
  await expect(panel.getByText("Contact form submits")).toBeVisible();
  await expect(panel.getByText("4 passed")).toBeVisible();

  // The redesign replaced the numbered columns, so no stage numeral should
  // survive anywhere in the rendered section.
  const rendered = await section.innerText();
  for (const numeral of ["01", "02", "03", "04", "05"]) {
    expect(rendered, `section should not render "${numeral}"`).not.toContain(
      numeral
    );
  }

  // Another stage swaps the artifact out rather than stacking it.
  await section.locator('[data-stage="Monitor"]:visible').click();
  await expect(panel.getByText("Status: online")).toBeVisible();
  await expect(panel.getByText("4 passed")).toHaveCount(0);

  await expect(
    section
      .getByText("Feedback from monitoring shapes the next release")
      .locator("visible=true")
  ).toBeVisible();
});

test("the service cards no longer show numbers", async ({ page }) => {
  await stubAnalytics(page);
  await page.goto("/");

  const rendered = await page.locator("#services").innerText();
  for (const numeral of ["01", "02", "03", "04", "05", "06"]) {
    expect(rendered, `services should not render "${numeral}"`).not.toContain(
      numeral
    );
  }
});

test("the service page delivery section has no stage numerals", async ({
  page,
}) => {
  await stubAnalytics(page);
  await page.goto("/services/testing-qa");

  const section = page.locator("#delivery");
  await expect(section).toBeVisible();

  // All five stages are shown expanded, so each title and its line are
  // readable without interaction.
  for (const stage of STAGES) {
    await expect(
      section.getByRole("heading", { name: stage, exact: true })
    ).toBeVisible();
  }

  const rendered = await section.innerText();
  for (const numeral of ["01", "02", "03", "04", "05"]) {
    expect(rendered, `delivery section should not render "${numeral}"`).not.toContain(
      numeral
    );
  }

  await expect(
    section.getByText("Feedback from monitoring shapes the next release")
  ).toBeVisible();
});

// The security review pipeline ends with a report rather than monitoring, so
// the feedback line would be a claim about work that stage does not include.
test("the security review delivery section omits the monitoring line", async ({
  page,
}) => {
  await stubAnalytics(page);
  await page.goto("/services/security-review");

  const section = page.locator("#delivery");
  await expect(
    section.getByRole("heading", { name: "Report", exact: true })
  ).toBeVisible();
  await expect(
    section.getByText("Feedback from monitoring shapes the next release")
  ).toHaveCount(0);
});
