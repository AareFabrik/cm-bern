// Orders from the poster page (/poster), saved in the Directus collection `poster_orders`.

export const MAX_POSTERS = 3;
export const MAX_NOTE = 1000;
/** Length of the text columns in Directus. */
export const MAX_TEXT = 255;

const REQUIRED = ["firstName", "lastName", "email", "street", "postalCode", "city"] as const;

/** The form fields as typed by the visitor. */
export type PosterOrderValues = Record<(typeof REQUIRED)[number] | "quantity" | "note", string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SWISS_POSTCODE = /^[1-9]\d{3}$/;

export function readPosterOrder(formData: FormData): PosterOrderValues {
  const text = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    firstName: text("firstName"),
    lastName: text("lastName"),
    email: text("email"),
    street: text("street"),
    postalCode: text("postalCode"),
    city: text("city"),
    quantity: text("quantity"),
    note: text("note"),
  };
}

/** The message to show when an order can't be accepted, or null if it is fine. */
export function checkPosterOrder(values: PosterOrderValues): string | null {
  if (REQUIRED.some((field) => !values[field])) return "Bitte fülle alle Pflichtfelder aus.";
  if (REQUIRED.some((field) => values[field].length > MAX_TEXT) || values.note.length > MAX_NOTE) {
    return "Deine Angaben sind zu lang.";
  }
  if (!EMAIL_PATTERN.test(values.email)) return "Bitte gib eine gültige E-Mail-Adresse an.";
  if (!SWISS_POSTCODE.test(values.postalCode)) return "Bitte gib eine gültige Schweizer Postleitzahl an.";
  if (!/^\d$/.test(values.quantity) || Number(values.quantity) < 1 || Number(values.quantity) > MAX_POSTERS) {
    return `Du kannst 1 bis ${MAX_POSTERS} Poster bestellen.`;
  }
  return null;
}

/** An order as an item of `poster_orders`. Expects values that passed `checkPosterOrder`. */
export function posterOrderItem(values: PosterOrderValues) {
  return {
    first_name: values.firstName,
    last_name: values.lastName,
    email: values.email,
    street: values.street,
    postal_code: values.postalCode,
    city: values.city,
    quantity: Number(values.quantity),
    note: values.note || null,
  };
}
