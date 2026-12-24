"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import type { z } from "zod";
import { motion } from "framer-motion";
import { DrawnTick } from "../shared/drawn-tick";
import { contactSchema } from "@/lib/contact-schema";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, string>) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Errors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const budgets = ["Around ৳12,000", "Around ৳19,000", "৳29,000 or more", "Not sure yet"];

// Pencilled in until it is filled, like the rest of the site
const inputClass =
  "w-full border-b-2 border-dashed border-foreground/30 bg-transparent py-2.5 text-lg outline-none transition-colors placeholder:font-hand placeholder:text-xl placeholder:text-foreground/45 not-placeholder-shown:border-solid not-placeholder-shown:border-foreground focus:border-solid focus:border-primary";

// The card is shorter than the form it replaces, so it would sit above the screen
const showCard = (el: HTMLElement | null) =>
  el?.scrollIntoView({ block: "center" });

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [budget, setBudget] = useState<string>("");
  const turnstileBox = useRef<HTMLDivElement>(null);
  const turnstileId = useRef<string | null>(null);

  function renderTurnstile() {
    if (!turnstileSiteKey || !turnstileBox.current || turnstileId.current) return;
    turnstileId.current =
      window.turnstile?.render(turnstileBox.current, {
        sitekey: turnstileSiteKey,
        theme: "light",
        // The normal box is 300px wide, more than the card has on a phone
        size: turnstileBox.current.offsetWidth < 300 ? "compact" : "flexible",
      }) ?? null;
  }

  useEffect(
    () => () => {
      if (turnstileId.current) window.turnstile?.remove(turnstileId.current);
      turnstileId.current = null;
    },
    [],
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      budget: String(fd.get("budget") || ""),
      message: String(fd.get("message") || ""),
    };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    // Turnstile adds this field to the form once the visitor passes
    const turnstileToken = String(fd.get("cf-turnstile-response") || "");
    if (turnstileSiteKey && !turnstileToken) {
      setSubmitError("Please wait for the security check to finish, then send again.");
      return;
    }
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, turnstileToken }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
      // A token works once, so the next try needs a new one
      if (turnstileId.current) window.turnstile?.reset(turnstileId.current);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <motion.div
        ref={showCard}
        role="status"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 rounded-[28px] bg-white p-7 text-foreground shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] md:p-12"
      >
        <DrawnTick className="w-16" />
        <h2 className="mt-2 font-heading text-4xl font-bold tracking-[-0.035em]">
          We have your message
        </h2>
        <p className="max-w-md text-lg leading-7 text-muted">
          You will hear from us within one business day. If you would rather
          talk now, pick a time for a call.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-draft flex flex-col gap-7 rounded-[28px] p-6 text-foreground shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] md:p-10"
    >
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <Field
          name="name"
          label="Your name"
          placeholder="Nusrat Jahan"
          error={errors.name}
        />
        <Field
          name="email"
          type="email"
          label="Email"
          placeholder="you@yourshop.com"
          error={errors.email}
        />
      </div>
      <Field
        name="company"
        label="Business name (optional)"
        placeholder="Your shop, clinic or company"
        error={errors.company}
      />

      <div className="flex flex-col gap-2">
        <span
          id="budget-label"
          className="text-base font-semibold"
        >
          Monthly budget
        </span>
        <div
          role="radiogroup"
          aria-labelledby="budget-label"
          className="flex flex-wrap gap-2"
        >
          {budgets.map((b) => (
            <button
              type="button"
              key={b}
              role="radio"
              aria-checked={budget === b}
              onClick={() => setBudget(b)}
              className={`rounded-full border px-4 py-2.5 text-base transition ${
                budget === b
                  ? "border-primary bg-primary font-semibold text-white shadow-[0_0_18px_rgba(255,49,49,0.5)]"
                  : "border-foreground/20 bg-white text-foreground hover:border-foreground/50"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
        <input type="hidden" name="budget" value={budget} />
        {errors.budget && (
          <span role="alert" className="text-sm text-[color:var(--color-primary-text)]">
            {errors.budget}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-base font-semibold"
        >
          What do you need help with?
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="We sell sarees on Facebook. Orders dropped after Eid and our ads cost more every month."
          className={inputClass}
        />
        {errors.message && (
          <span
            id="contact-message-error"
            role="alert"
            className="text-sm text-[color:var(--color-primary-text)]"
          >
            {errors.message}
          </span>
        )}
      </div>

      {turnstileSiteKey && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            onReady={renderTurnstile}
          />
          {/* Holds its height so the button does not jump when the check appears */}
          <div ref={turnstileBox} className="min-h-[65px] max-w-[300px]" />
        </>
      )}

      {submitError && (
        <span role="alert" className="text-sm text-[color:var(--color-primary-text)]">
          {submitError}
        </span>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-accent mt-2 self-start disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-base font-semibold"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
      />
      {error && (
        <span id={errorId} role="alert" className="text-sm text-[color:var(--color-primary-text)]">
          {error}
        </span>
      )}
    </div>
  );
}
