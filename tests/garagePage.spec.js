import { test, expect } from "../myFixtures.js";

test.describe("Garage page", () => {
  test("Logged in user opens garage without login", async ({ userGaragePage }) => {
    await expect(userGaragePage.page).toHaveURL("/panel/garage");
    await expect(userGaragePage.pageTitle).toHaveText("Garage");
    await expect(userGaragePage.profileDropdown).toBeVisible();
  });
});
