"use client";

import { useActionState, useEffect, useRef } from "react";
import { MAX_NOTE, MAX_POSTERS, MAX_TEXT } from "@/lib/posterOrder";
import formStyles from "../kontakt/kontakt.module.css";
import { orderPoster, type PosterOrderState } from "./actions";
import styles from "./poster.module.css";
import TwintDonation from "./TwintDonation";

const initialState: PosterOrderState = { status: "idle" };

/** Order form with the donation box; both make way for a thank-you once the order is saved. */
export default function PosterOrder() {
  const [state, formAction, pending] = useActionState(orderPoster, initialState);
  const thanks = useRef<HTMLDivElement>(null);

  // The form is much taller than the thank-you, which would otherwise end up above the visible part.
  useEffect(() => {
    if (state.status === "success") thanks.current?.focus();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div ref={thanks} tabIndex={-1} className={styles.thanks}>
        <div className={formStyles.success} role="status">
          <h2>Danke für deine Bestellung!</h2>
          <p>Wir liefern so bald wie möglich. Bei Fragen melden wir uns per E-Mail.</p>
        </div>
        <TwintDonation />
      </div>
    );
  }

  const values = state.status === "error" ? state.values : undefined;

  return (
    <>
      <form action={formAction} className={`${formStyles.form} ${styles.form}`}>
        <fieldset className={formStyles.nameRow}>
          <legend>
            Name <span aria-hidden>*</span>
          </legend>
          <label>
            <span>Vorname</span>
            <input name="firstName" autoComplete="given-name" required maxLength={MAX_TEXT} defaultValue={values?.firstName} />
          </label>
          <label>
            <span>Nachname</span>
            <input name="lastName" autoComplete="family-name" required maxLength={MAX_TEXT} defaultValue={values?.lastName} />
          </label>
        </fieldset>

        <label>
          <span>
            E-Mail <span aria-hidden>*</span>
          </span>
          <input type="email" name="email" autoComplete="email" required maxLength={MAX_TEXT} defaultValue={values?.email} />
        </label>

        <label>
          <span>
            Strasse und Hausnummer <span aria-hidden>*</span>
          </span>
          <input name="street" autoComplete="street-address" required maxLength={MAX_TEXT} defaultValue={values?.street} />
        </label>

        <div className={styles.cityRow}>
          <label>
            <span>
              PLZ <span aria-hidden>*</span>
            </span>
            <input
              name="postalCode"
              autoComplete="postal-code"
              inputMode="numeric"
              pattern="[1-9][0-9]{3}"
              title="Schweizer Postleitzahl mit vier Ziffern"
              required
              maxLength={4}
              defaultValue={values?.postalCode}
            />
          </label>
          <label>
            <span>
              Ort <span aria-hidden>*</span>
            </span>
            <input name="city" autoComplete="address-level2" required maxLength={MAX_TEXT} defaultValue={values?.city} />
          </label>
        </div>

        <label className={styles.quantity}>
          <span>
            Anzahl Poster (max. {MAX_POSTERS}) <span aria-hidden>*</span>
          </span>
          <input type="number" name="quantity" min={1} max={MAX_POSTERS} step={1} required defaultValue={values?.quantity ?? "1"} />
        </label>

        <label>
          <span>Wo dürfen wir das Poster deponieren, wenn du nicht zu Hause bist?</span>
          <textarea
            name="note"
            rows={3}
            maxLength={MAX_NOTE}
            placeholder="z. B. im Milchkasten oder hinter der Haustür"
            defaultValue={values?.note}
          />
        </label>

        {/* Spam trap: hidden from people, often filled in by bots. */}
        <div className={formStyles.trap} aria-hidden>
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {state.status === "error" && (
          <p className={formStyles.error} role="alert">
            {state.message}
          </p>
        )}

        <div className={formStyles.footer}>
          <p className={formStyles.hint}>* Pflichtfeld</p>
          <button type="submit" className={formStyles.submit} disabled={pending}>
            {pending ? "Wird gesendet…" : "Gratis bestellen"}
          </button>
        </div>
      </form>
      <TwintDonation className={styles.donation} />
    </>
  );
}
