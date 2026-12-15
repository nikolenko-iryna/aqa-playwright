import { test, expect } from "@playwright/test";

test.describe("POST /api/cars", () => {
  test("creates a car", async ({ request }) => {
    await request.post("https://qauto.forstudy.space/api/auth/signin", {
      data: {
        email: process.env.USER_EMAIL,
        password: process.env.USER_PASSWORD,
        remember: false,
      },
    });

    const response = await request.post("https://qauto.forstudy.space/api/cars", {
      data: { carBrandId: 1, carModelId: 1, mileage: 122 },
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.data.carBrandId).toBe(1);
  });

  test("does not create a car with wrong brand", async ({ request }) => {
    await request.post("https://qauto.forstudy.space/api/auth/signin", {
      data: {
        email: process.env.USER_EMAIL,
        password: process.env.USER_PASSWORD,
        remember: false,
      },
    });

    const response = await request.post("https://qauto.forstudy.space/api/cars", {
      data: { carBrandId: 999, carModelId: 1, mileage: 122 },
    });

    expect(response.status()).toBe(404);
  });

  test("does not create a car without login", async ({ request }) => {
    const response = await request.post("https://qauto.forstudy.space/api/cars", {
      data: { carBrandId: 1, carModelId: 1, mileage: 122 },
    });

    expect(response.status()).toBe(401);
  });
});

