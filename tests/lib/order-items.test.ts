import { describe, expect, it } from "vitest";
import { orderItemsSchema } from "../../lib/validations";

const line = { productId: "p1", quantity: 2, sauces: ["Mayonaise"], seasonings: [], unitPrice: 3.5 };

describe("orderItemsSchema", () => {
  it("aanvaardt een gewone bestelregel", () => {
    expect(orderItemsSchema.safeParse([line]).success).toBe(true);
  });
  it.each([0, -3, 1.5, 51])("weigert aantal %s", (quantity) => {
    expect(orderItemsSchema.safeParse([{ ...line, quantity }]).success).toBe(false);
  });
  it("weigert een lege of veel te lange lijst", () => {
    expect(orderItemsSchema.safeParse([]).success).toBe(false);
    expect(orderItemsSchema.safeParse(Array(51).fill(line)).success).toBe(false);
  });
});
