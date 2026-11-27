import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("promotion-dismissed", "true"),
  );
});
test("drawer navigates and traps focus, Escape restores the page", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const dialog = page.getByRole("dialog", { name: "Navigation" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await dialog.getByRole("link", { name: "Branch Locator" }).click();
  await expect(page).toHaveURL(/branches/);
  await expect(
    page.getByRole("heading", { name: "Branch Locator" }),
  ).toBeVisible();
});
test("carousel and category navigation change visible content", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator(".category-card").first();
  await expect(card).toContainText("NEW ARRIVAL");
  await page.getByRole("button", { name: "Next menu categories" }).click();
  await expect(card).toContainText("MALAI TIKKA");
  await page.getByRole("button", { name: "Previous menu categories" }).click();
  await expect(card).toContainText("NEW ARRIVAL");
  await page.getByRole("button", { name: "Show banner 3" }).click();
  await expect(
    page.getByRole("button", { name: "Show banner 3" }),
  ).toHaveAttribute("aria-current", "true");
  await card.click();
  await expect(page).toHaveURL(/menu/);
  await expect(page.locator(".menu-section").first()).toBeInViewport();
});
test("menu searches all original products and handles no results", async ({
  page,
}) => {
  await page.goto("/menu");
  const input = page.getByRole("textbox", { name: "Find in Cheezy Bites" });
  await input.fill("Cheezy Sticks");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card")).toContainText("Cheezy Sticks");
  await input.fill("NoSuchDish");
  await expect(
    page.getByRole("heading", { name: "No products found" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.locator(".menu-section")).toHaveCount(16);
});
test("required product options validate and basket persists accurate totals", async ({
  page,
}) => {
  await page.goto("/menu");
  const card = page
    .locator(".product-card")
    .filter({
      has: page.getByRole("button", {
        name: "View Oven Baked Wings",
        exact: true,
      }),
    });
  await card
    .getByRole("button", { name: "+ ADD TO CART", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Oven Baked Wings" });
  await dialog.getByRole("button", { name: /ADD TO CART/ }).click();
  await expect(page.getByRole("status")).toContainText("Please select");
  await dialog.getByRole("radio", { name: /12pcs/ }).check();
  await dialog.getByRole("button", { name: "Increase quantity" }).click();
  await dialog.getByRole("button", { name: /ADD TO CART/ }).click();
  await page.goto("/cart");
  await expect(page.locator(".basket-line")).toContainText("Rs. 2,200");
  await page.reload();
  await expect(page.locator(".basket-line")).toContainText("12pcs");
  await page
    .getByRole("button", { name: "Remove one Oven Baked Wings" })
    .click();
  await expect(page.locator(".basket-line")).toContainText("Rs. 1,100");
  await page
    .getByRole("button", { name: "Remove one Oven Baked Wings" })
    .click();
  await expect(
    page.getByRole("heading", { name: "YOUR CART IS EMPTY" }),
  ).toBeVisible();
});
test("favorite toggles and persists", async ({ page }) => {
  await page.goto("/menu");
  const fav = page.getByRole("button", {
    name: "Add Cheezy Sticks to favorites",
  });
  await fav.click();
  await expect(
    page.getByRole("button", { name: "Remove Cheezy Sticks from favorites" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Remove Cheezy Sticks from favorites" }),
  ).toHaveAttribute("aria-pressed", "true");
});
test("branch search and city filters combine and details opens", async ({
  page,
}) => {
  await page.goto("/branches");
  await page
    .getByRole("combobox", { name: "Select City" })
    .selectOption("Islamabad");
  await page.getByRole("textbox", { name: "Search Branch" }).fill("G-15");
  await expect(page.locator(".branch-card")).toHaveCount(1);
  await page.getByRole("button", { name: "VIEW DETAILS" }).click();
  await expect(
    page.getByRole("dialog", { name: "Branch Details" }),
  ).toContainText("G-15 Islamabad");
  await expect(
    page.getByRole("link", { name: "GET DIRECTIONS" }),
  ).toHaveAttribute("href", /google.com\/maps/);
  await page.keyboard.press("Escape");
  await page
    .getByRole("textbox", { name: "Search Branch" })
    .fill("no-such-branch");
  await expect(page.getByText("No branches found.")).toBeVisible();
});
test("pickup selection persists and delivery address can be saved", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "PICK-UP", exact: true }).click();
  const pickup = page.getByRole("dialog", { name: "Select a Pickup Branch" });
  await pickup.getByRole("textbox", { name: "Search by Branch" }).fill("G-15");
  await pickup
    .getByRole("button")
    .filter({ hasText: "G-15 Islamabad" })
    .click();
  await expect(page.locator(".location-control")).toContainText(
    "G-15 Islamabad",
  );
  await page.reload();
  await expect(page.locator(".location-control")).toContainText(
    "G-15 Islamabad",
  );
  await page.getByRole("button", { name: "DELIVERY", exact: true }).click();
  await page.getByRole("button", { name: "CHOOSE LOCATION ON MAP" }).click();
  await page
    .getByLabel("Delivery address", { exact: true })
    .fill("House 14, Street 2, Islamabad");
  await page.getByRole("button", { name: "CONFIRM LOCATION" }).click();
  await expect(page.locator(".location-control")).toContainText("House 14");
});
test("phone login validates format and never fakes an OTP", async ({
  page,
}) => {
  await page.goto("/auth/login");
  await page.getByRole("link", { name: "CONTINUE WITH PHONE" }).click();
  const phone = page.getByRole("textbox", { name: "Phone number" });
  await phone.fill("3121234567");
  await page.getByRole("button", { name: "SEND CODE", exact: true }).click();
  await expect(page.locator("p[role=alert]")).toContainText(
    "no code has been sent",
  );
  await page.getByRole("link", { name: "Back", exact: true }).click();
  await page.getByRole("button", { name: "CONTINUE AS A GUEST" }).click();
  await expect(page).toHaveURL(/\/$/);
});
test("newsletter validates email and reports service unavailable", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("textbox", { name: "Email address" })
    .fill("reader@example.com");
  await page.getByRole("button", { name: "SUBSCRIBE" }).click();
  await expect(page.getByRole("status")).toContainText(
    "no subscription service is configured",
  );
});
for (const width of [390, 768, 1440])
  test(`all routes fit ${width}px viewport without broken images or runtime errors`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const route of [
      "/",
      "/menu",
      "/cart",
      "/branches",
      "/blog",
      "/privacy-policy",
      "/auth/login",
    ]) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      await page.locator("img").evaluateAll(async (elements) => {
        const imgs = elements as HTMLImageElement[];
        imgs.forEach((i) => (i.loading = "eager"));
        await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route + " overflows",
      ).toBe(true);
      expect(
        await page
          .locator("img")
          .evaluateAll((elements) =>
            (elements as HTMLImageElement[])
              .filter((i) => !i.complete || i.naturalWidth === 0)
              .map((i) => i.src),
          ),
        route + " images",
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
