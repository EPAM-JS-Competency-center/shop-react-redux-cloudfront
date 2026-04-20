import { handler } from "../lambda/handlers/getProductsById";

describe("getProductsById handler", () => {
  test("returns 400 when productId is missing", async () => {
    const response = await handler({ pathParameters: {} });

    expect(response.statusCode).toBe(400);
    expect(JSON.parse(response.body)).toEqual({ message: "Missing productId" });
  });

  test("returns 404 when product is not found", async () => {
    const response = await handler({ pathParameters: { productId: "999" } });

    expect(response.statusCode).toBe(404);
    expect(JSON.parse(response.body)).toEqual({ message: "Product not found" });
  });

  test("returns 200 with product when found", async () => {
    const response = await handler({ pathParameters: { productId: "1" } });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toMatchObject({
      id: "1",
      title: "Laptop",
    });
  });
});
