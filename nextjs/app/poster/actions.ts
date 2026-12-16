"use server";

import { headers } from "next/headers";
import { checkPosterOrder, posterOrderItem, readPosterOrder, type PosterOrderValues } from "@/lib/posterOrder";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { directusFetch } from "@/lib/rides";

export type PosterOrderState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; values: PosterOrderValues };

// Per client and hour. Generous, because people in one household or office share an address.
const allowOrder = createRateLimiter({ limit: 10, windowMs: 60 * 60 * 1000 });

/** Saves a poster order as an item in the Directus collection `poster_orders`. */
export async function orderPoster(_prev: PosterOrderState, formData: FormData): Promise<PosterOrderState> {
  // Hidden field that people never fill in; bots usually do. Pretend it worked.
  if (formData.get("website")) return { status: "success" };

  const values = readPosterOrder(formData);
  const problem = checkPosterOrder(values);
  if (problem) return { status: "error", message: problem, values };

  if (!allowOrder(clientIp(await headers()))) {
    return {
      status: "error",
      message: "Von deinem Anschluss kamen gerade sehr viele Bestellungen. Bitte versuche es in einer Stunde nochmals.",
      values,
    };
  }

  try {
    const response = await directusFetch("/items/poster_orders", {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(posterOrderItem(values)),
    });
    if (!response.ok) {
      console.error(`Directus poster order request failed: ${response.status}`, await response.text());
      throw new Error(`Directus responded ${response.status}`);
    }
  } catch (error) {
    console.error("Saving poster order failed:", error);
    return {
      status: "error",
      message: "Deine Bestellung konnte nicht gespeichert werden. Bitte versuche es später nochmals.",
      values,
    };
  }

  return { status: "success" };
}
