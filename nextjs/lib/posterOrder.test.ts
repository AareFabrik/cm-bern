import { describe, expect, it } from "vitest";
import { checkPosterOrder, MAX_POSTERS, posterOrderItem, readPosterOrder, type PosterOrderValues } from "./posterOrder";

const valid: PosterOrderValues = {
  firstName: "Mia",
  lastName: "Muster",
  email: "mia@example.ch",
  street: "Musterweg 1",
  postalCode: "3005",
  city: "Bern",
  quantity: "1",
  note: "",
};

describe("readPosterOrder", () => {
  it("trims the submitted fields and treats missing ones as empty", () => {
    const form = new FormData();
    form.set("firstName", "  Mia ");
    form.set("note", " im Milchkasten\n");
    expect(readPosterOrder(form)).toMatchObject({ firstName: "Mia", note: "im Milchkasten", street: "" });
  });
});

describe("checkPosterOrder", () => {
  it("accepts a complete order without a note", () => {
    expect(checkPosterOrder(valid)).toBeNull();
  });

  it.each(["firstName", "lastName", "email", "street", "postalCode", "city"] as const)("requires %s", (field) => {
    expect(checkPosterOrder({ ...valid, [field]: "" })).toBe("Bitte fülle alle Pflichtfelder aus.");
  });

  it("refuses an invalid email address", () => {
    expect(checkPosterOrder({ ...valid, email: "mia@example" })).toMatch(/E-Mail/);
  });

  it.each(["300", "30055", "0300", "D-3005"])("refuses %s as a Swiss postcode", (postalCode) => {
    expect(checkPosterOrder({ ...valid, postalCode })).toMatch(/Postleitzahl/);
  });

  it("accepts postcodes outside Bern", () => {
    expect(checkPosterOrder({ ...valid, postalCode: "8004" })).toBeNull();
  });

  it("allows at most 3 posters", () => {
    expect(MAX_POSTERS).toBe(3);
    expect(checkPosterOrder({ ...valid, quantity: "3" })).toBeNull();
  });

  it.each(["", "0", "4", "1.5", "-1", "zwei"])("refuses a quantity of '%s'", (quantity) => {
    expect(checkPosterOrder({ ...valid, quantity })).toMatch(/1 bis 3/);
  });

  it("refuses text longer than the database fields", () => {
    expect(checkPosterOrder({ ...valid, street: "x".repeat(256) })).toMatch(/zu lang/);
    expect(checkPosterOrder({ ...valid, note: "x".repeat(1001) })).toMatch(/zu lang/);
  });
});

describe("posterOrderItem", () => {
  it("maps the form to the Directus fields, with quantity as a number and no empty note", () => {
    expect(posterOrderItem({ ...valid, quantity: "2" })).toEqual({
      first_name: "Mia",
      last_name: "Muster",
      email: "mia@example.ch",
      street: "Musterweg 1",
      postal_code: "3005",
      city: "Bern",
      quantity: 2,
      note: null,
    });
  });

  it("keeps the delivery note", () => {
    expect(posterOrderItem({ ...valid, note: "im Milchkasten" }).note).toBe("im Milchkasten");
  });
});
