import { handler } from "../lambda/handlers/getProductsList";

describe("getProductsList handler", () => {
  test("returns 200 with products array", async () => {
    const response = await handler();

    expect(response.statusCode).toBe(200);
    expect(response.headers["Access-Control-Allow-Origin"]).toBe("*");

    const body = JSON.parse(response.body);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("id");
    expect(body[0]).toHaveProperty("title");
  });
});
