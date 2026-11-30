"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "./actions";
import styles from "./kontakt.module.css";

const initialState: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className={styles.success} role="status">
        <h2>Danke für deine Nachricht!</h2>
        <p>Wir melden uns so bald wie möglich bei dir.</p>
      </div>
    );
  }

  const values = state.status === "error" ? state.values : undefined;

  return (
    <form action={formAction} className={styles.form}>
      <fieldset className={styles.nameRow}>
        <legend>
          Name <span aria-hidden>*</span>
        </legend>
        <label>
          <span>Vorname</span>
          <input name="firstName" autoComplete="given-name" required maxLength={120} defaultValue={values?.firstName} />
        </label>
        <label>
          <span>Nachname</span>
          <input name="lastName" autoComplete="family-name" required maxLength={120} defaultValue={values?.lastName} />
        </label>
      </fieldset>

      <label>
        <span>
          E-Mail <span aria-hidden>*</span>
        </span>
        <input type="email" name="email" autoComplete="email" required maxLength={255} defaultValue={values?.email} />
      </label>

      <label>
        <span>
          Nachricht <span aria-hidden>*</span>
        </span>
        <textarea name="message" rows={7} required maxLength={5000} defaultValue={values?.message} />
      </label>

      {/* Spam trap: hidden from people, often filled in by bots. */}
      <div className={styles.trap} aria-hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.status === "error" && (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      )}

      <div className={styles.footer}>
        <p className={styles.hint}>* Pflichtfeld</p>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Wird gesendet…" : "Absenden"}
        </button>
      </div>
    </form>
  );
}
