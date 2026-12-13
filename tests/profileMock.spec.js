import { test, expect } from "@playwright/test";

test("profile page shows mocked user data", async ({ browser }) => {
  const context = await browser.newContext({
    storageState: "playwright/.auth/user.json",
  });
  const page = await context.newPage();

  await page.route("**/api/users/profile", async (route) => {
    const response = await route.fetch();
    const json = await response.json();
    json.data.name = "Test29";
    json.data.lastName = "Mock";
    await route.fulfill({ response, json });
  });

  await page.goto("/panel/profile");

  await expect(page.getByText("Test29 Mock")).toBeVisible();

  await context.close();
});


