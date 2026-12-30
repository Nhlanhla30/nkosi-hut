import { test, expect, type Page } from "@playwright/test";
import {
  choose,
  stubAnalytics,
  tick,
  waitForPreselectedType,
} from "./helpers";

const next = (page: Page) => page.getByRole("button", { name: "Next" });

// Walks the Starter website package brief up to the review step. With a
// package there is no budget step, so this is type, details, timeline, you.
async function fillStarterBrief(page: Page) {
  await page.goto("/start?service=websites&package=starter-website");

  // Step 1: the package already chose the project type.
  await waitForPreselectedType(page, "Website");
  await next(page).click();

  // Step 2: the Website branch. pageCount comes preset from the package.
  await choose(page, "websiteKind", "New site");
  await choose(page, "contentReady", "Yes");
  await choose(page, "hasLogo", "Yes");
  await choose(page, "hasDomain", "Yes");
  await next(page).click();

  // Step 3: timeline.
  await choose(page, "timeline", "Flexible");
  await next(page).click();

  // Step 4: about you.
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.co.za");
  await choose(page, "replyChannel", "Email");
  await choose(page, "heardAbout", "Referral");
  await next(page).click();

  await expect(
    page.getByRole("heading", { name: "Review and submit" })
  ).toBeVisible();
}

test("the url field rejects abc and accepts a bare domain", async ({ page }) => {
  await stubAnalytics(page);
  await page.goto("/start?service=testing-qa");
  await waitForPreselectedType(page, "Testing and QA");
  await next(page).click();

  const field = page.getByLabel("What is the link to the site or app?");
  const error = page.getByText("Enter a valid web address");

  await field.fill("abc");
  await next(page).click();
  await expect(error).toBeVisible();

  await field.fill("mybusiness.co.za");
  await next(page).click();
  await expect(error).toHaveCount(0);
});

test("a package skips the budget step", async ({ page }) => {
  await stubAnalytics(page);
  await page.goto("/start?service=websites&package=starter-website");

  // exact, because the polite live region also announces "Step 1 of 5: ...".
  await expect(page.getByText("Step 1 of 5", { exact: true })).toBeVisible();
  await expect(page.getByText("You picked:")).toBeVisible();
});

// A separate test so it gets a fresh context: the brief saves progress to
// localStorage, and a restored draft would carry the package over.
test("without a package the budget step is shown", async ({ page }) => {
  await stubAnalytics(page);
  await page.goto("/start?service=websites");

  await expect(page.getByText("Step 1 of 6", { exact: true })).toBeVisible();
});

test("consent is required, and a successful send shows the success screen", async ({
  page,
}) => {
  await stubAnalytics(page);

  // Never post to Formspree from a test.
  let submissions = 0;
  await page.route("**/formspree.io/**", (route) => {
    submissions += 1;
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    });
  });

  await fillStarterBrief(page);

  const send = page.getByRole("button", { name: "Send my brief" });

  await send.click();
  await expect(
    page.getByText("Please agree before sending your brief.")
  ).toBeVisible();
  expect(submissions).toBe(0);

  await tick(page, "consent");
  await send.click();

  await expect(
    page.getByRole("heading", { name: "Thanks, your brief is in." })
  ).toBeVisible();
  expect(submissions).toBe(1);
});

// The repositioning added six priced packages. A package fixes the starting
// price, so the budget step is dropped: these two cover a package reached
// from a service page tier and one from the homepage pricing rows.
const PRICED_PACKAGES = [
  "/start?service=security-review&package=business-security-checkup",
  "/start?service=ai-automation&package=ai-workflow-audit",
];

for (const url of PRICED_PACKAGES) {
  test(`${url} skips the budget step`, async ({ page }) => {
    await stubAnalytics(page);
    await page.goto(url);

    // exact, because the polite live region also announces the step.
    await expect(page.getByText("Step 1 of 5", { exact: true })).toBeVisible();
    await expect(page.getByText("You picked:")).toBeVisible();
  });
}
