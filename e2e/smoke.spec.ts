import { test, expect } from "@playwright/test";
import { stubAnalytics } from "./helpers";

// Routes are read from the sitemap rather than hardcoded, so a new page is
// covered the moment it is added to the sitemap.
test("every sitemap route returns 200 and renders an h1", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);

  const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname
  );
  expect(paths.length).toBeGreaterThan(5);

  for (const path of paths) {
    const response = await page.goto(path);
    expect(response?.status(), `${path} should return 200`).toBe(200);
    await expect(
      page.locator("h1").first(),
      `${path} should render an h1`
    ).toBeVisible();
  }
});

const CONSOLE_PAGES = [
  "/",
  "/about",
  "/contact",
  "/start",
  "/services/testing-qa",
];

for (const path of CONSOLE_PAGES) {
  // This also covers the Content-Security-Policy: a directive that blocked a
  // script, style, font or fetch the site needs would surface here as a
  // console violation.
  test(`no console errors on ${path}`, async ({ page }) => {
    await stubAnalytics(page);

    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });
    page.on("pageerror", (error) => errors.push(String(error)));

    // load plus a settle window rather than networkidle, which the Playwright
    // docs discourage and which does not reliably quiesce here.
    await page.goto(path, { waitUntil: "load" });
    await page.waitForTimeout(1500);

    expect(errors).toEqual([]);
  });
}

test("the whatsapp button points at our number", async ({ page }) => {
  await stubAnalytics(page);
  await page.goto("/");

  const button = page.getByRole("link", {
    name: "Chat with Nkosi Hut on WhatsApp",
  });
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute("href", /wa\.me\/27659906572/);
});

// The personal LinkedIn profile was removed from the site. This guards the
// footer, the JSON-LD sameAs list and anywhere else it could creep back in.
test("no personal LinkedIn profile is linked anywhere", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname
  );

  for (const path of paths) {
    await page.goto(path);
    const html = await page.content();
    expect(html, `${path} should not link a personal LinkedIn profile`).not.toContain(
      "linkedin.com/in/"
    );
  }
});

test("security.txt is published with a security contact", async ({
  request,
}) => {
  const response = await request.get("/.well-known/security.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/plain");

  const body = await response.text();
  expect(body).toContain("Contact: mailto:security@nkosihut.co.za");
  expect(body).toContain("Canonical: https://nkosihut.co.za/.well-known/security.txt");

  // RFC 9116 makes the file invalid once Expires passes, so a lapsed date
  // should fail here rather than quietly go stale in production.
  const expires = body.match(/^Expires:\s*(.+)$/m);
  expect(expires, "security.txt should declare an Expires date").not.toBeNull();
  expect(new Date(expires![1]).getTime()).toBeGreaterThan(Date.now());
});

test("the public email is hello@, not a personal address", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname
  );

  for (const path of paths) {
    await page.goto(path);
    const html = await page.content();
    expect(html, `${path} should not expose the old address`).not.toContain(
      "nhlanhla@nkosihut.co.za"
    );
  }
});

// Tool and tech-stack names were taken out of the visitor-facing copy so the
// site reads in outcomes rather than in a stack list. This guards that: the
// names are easy to reintroduce in a hurry, and a tender reader should not
// have to translate them. ISTQB, OWASP and POPIA are deliberately absent from
// the list, being a certification and two standards rather than tools.
//
// /privacy is excluded on purpose. POPIA requires that the actual recipients
// of personal information are named, so the processors there have to stay.
const TOOL_NAMES = [
  "Next.js",
  "React Native",
  "React",
  "Expo",
  "Firebase",
  "Firestore",
  "Vercel",
  "Sanity",
  "Resend",
  "Supabase",
  "Tailwind",
  "GitHub Actions",
  "AWS",
  "Terraform",
  "Docker",
  "Playwright",
  "Figma",
  "Yoco",
];

test("no tool or tech-stack names in visitor-facing copy", async ({
  page,
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .filter((path) => path !== "/privacy");

  for (const path of paths) {
    await page.goto(path);

    // Visible text plus the metadata a search result shows, because the
    // titles, descriptions and keywords are copy a visitor reads too.
    const meta = await page
      .locator(
        [
          "title",
          'meta[name="description"]',
          'meta[name="keywords"]',
          'meta[property^="og:"]',
          'meta[name^="twitter:"]',
        ].join(", ")
      )
      .evaluateAll((nodes) =>
        nodes
          .map((node) => node.getAttribute("content") ?? node.textContent ?? "")
          .join(" ")
      );
    const text = `${await page.locator("body").innerText()} ${meta}`;

    for (const name of TOOL_NAMES) {
      // Word boundaries, so "Expo" does not match "Exposed secrets" and
      // "AWS" does not match a longer word that happens to contain it.
      const pattern = new RegExp(
        `\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
        "i"
      );
      expect(text, `${path} should not name ${name}`).not.toMatch(pattern);
    }
  }
});
