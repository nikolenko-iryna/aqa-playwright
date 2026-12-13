import { test as setup } from "@playwright/test";

const authFile = "playwright/.auth/user.json";
setup("Login and save storage state", async ({ page }) => {
  await page.goto("/");
  await page.locator(".header_signin").click();
  await page.locator("#signinEmail").fill(process.env.USER_EMAIL);
  await page.locator("#signinPassword").fill(process.env.USER_PASSWORD);
  await page.locator("app-signin-modal .modal-footer .btn-primary").click();
   await page.waitForURL("/panel/garage");

  await page.context().storageState({ path: authFile });
});
