import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Daniel");
});

test("project navigation brings the first card into view", async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect
    .poll(async () =>
      Math.abs((await page.locator("#work").boundingBox())?.y ?? Infinity),
    )
    .toBeLessThan(2);
  await page.getByRole("button", { name: "Scroll to explore" }).click();
  const first = page.locator("#work article").first();
  await expect
    .poll(async () => Math.abs((await first.boundingBox())?.x ?? Infinity))
    .toBeLessThan(2);
  await expect(first.getByRole("heading", { level: 3 })).toBeInViewport();
});

test("timeline dots align with each heading", async ({ page }) => {
  await page.evaluate(() => document.fonts.ready);
  const errors = await page.locator("[data-point]").evaluateAll((points) =>
    points.map((point) => {
      const heading = point
        .querySelector("[data-heading]")!
        .getBoundingClientRect();
      const dot = getComputedStyle(point, "::before");
      const center =
        point.getBoundingClientRect().top +
        parseFloat(dot.top) +
        parseFloat(dot.height) / 2 +
        new DOMMatrix(dot.transform).m42;
      return Math.abs(center - heading.top - heading.height / 2);
    }),
  );
  expect(Math.max(...errors)).toBeLessThan(1);
});

test("scrolling advances the timeline and the earlier roles expand", async ({
  page,
}) => {
  const earlier = page.locator("summary");
  await earlier.evaluate((el) =>
    el.scrollIntoView({ behavior: "instant", block: "center" }),
  );
  await expect(page.locator("details[data-reached]")).toBeVisible();
  await earlier.click();
  await expect(page.getByText("Swimming Instructor")).toBeVisible();
});

test("the résumé renders and the copy button writes the displayed email", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page
    .locator("#resume")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  const preview = page.getByLabel("Open resume PDF");
  await expect(preview).toHaveAttribute("href", "/resume.pdf");
  await preview
    .locator("img")
    .evaluate((img: HTMLImageElement) => img.decode());
  await expect(preview.locator("img")).toBeInViewport();
  await page
    .locator("#contact")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await page.getByRole("button", { name: "Copy email address" }).click();
  const address = await page.locator('a[href^="mailto:"]').innerText();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    address,
  );
});

test("reduced motion stacks projects and shows the static toolkit", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.locator("nav canvas")).toBeHidden();
  await expect(page.getByText("Languages", { exact: true })).toBeVisible();
  const cards = page.locator("#work article");
  await expect(cards.first()).toBeVisible();
  const bounds = await cards.evaluateAll((nodes) =>
    nodes.map((n) => n.getBoundingClientRect()),
  );
  expect(bounds.length).toBeGreaterThan(1);
  for (let i = 1; i < bounds.length; i++)
    expect(bounds[i].top).toBeGreaterThanOrEqual(bounds[i - 1].bottom - 1);
});
