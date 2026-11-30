"use server";

import { directusFetch } from "@/lib/rides";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; values: ContactValues };

export type ContactValues = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};

const MAX_NAME = 120;
const MAX_MESSAGE = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Saves a contact form message as an item in the Directus collection `contact_messages`. */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values: ContactValues = {
    firstName: text(formData, "firstName"),
    lastName: text(formData, "lastName"),
    email: text(formData, "email"),
    message: text(formData, "message"),
  };

  // Hidden field that people never fill in; bots usually do. Pretend it worked.
  if (text(formData, "website")) return { status: "success" };

  if (!values.firstName || !values.lastName || !values.email || !values.message) {
    return { status: "error", message: "Bitte fülle alle Felder aus.", values };
  }
  if (!EMAIL_PATTERN.test(values.email)) {
    return { status: "error", message: "Bitte gib eine gültige E-Mail-Adresse an.", values };
  }
  if (
    values.firstName.length > MAX_NAME ||
    values.lastName.length > MAX_NAME ||
    values.email.length > 255 ||
    values.message.length > MAX_MESSAGE
  ) {
    return { status: "error", message: "Deine Angaben sind zu lang.", values };
  }

  try {
    const response = await directusFetch("/items/contact_messages", {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: values.firstName,
        last_name: values.lastName,
        email: values.email,
        message: values.message,
      }),
    });
    if (!response.ok) {
      console.error(`Directus contact message request failed: ${response.status}`, await response.text());
      throw new Error(`Directus responded ${response.status}`);
    }
  } catch (error) {
    console.error("Saving contact message failed:", error);
    return {
      status: "error",
      message: "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es später nochmals.",
      values,
    };
  }

  return { status: "success" };
}
