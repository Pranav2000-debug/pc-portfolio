"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import SwapIcon from "@/components/shared/SwapIcon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CONTACT_LIMITS, EMAIL_RE } from "@/lib/contact";
import FormField from "./FormField";

type FieldName = "name" | "email" | "subject" | "message";
type Status = "idle" | "loading" | "success" | "error";

const FIELDS: {
  name: FieldName;
  label: string;
  max: number;
  type?: "email";
  autoComplete?: string;
  multiline?: boolean;
}[] = [
  { name: "name", label: "Name", max: CONTACT_LIMITS.name, autoComplete: "name" },
  { name: "email", label: "Email", max: CONTACT_LIMITS.email, type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", max: CONTACT_LIMITS.subject },
  { name: "message", label: "Message", max: CONTACT_LIMITS.message, multiline: true },
];

type Values = Record<FieldName, string> & { contact_hp: string };
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = { name: "", email: "", subject: "", message: "", contact_hp: "" };

function validate(field: (typeof FIELDS)[number], value: string): string | undefined {
  const v = value.trim();
  if (!v) return `${field.label} is required.`;
  if (field.name === "email" && !EMAIL_RE.test(v)) return "Enter a valid email address.";
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const loading = status === "loading";

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Re-check as they type so an error clears as soon as the field is fixed.
    const field = FIELDS.find((f) => f.name === name);
    if (field && errors[field.name]) {
      setErrors((prev) => ({ ...prev, [field.name]: validate(field, value) }));
    }
    if (status === "success" || status === "error") setStatus("idle");
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = FIELDS.find((f) => f.name === e.target.name);
    if (field) setErrors((prev) => ({ ...prev, [field.name]: validate(field, e.target.value) }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const next: Errors = {};
    for (const f of FIELDS) next[f.name] = validate(f, values[f.name]);
    setErrors(next);
    const firstInvalid = FIELDS.find((f) => next[f.name]);
    if (firstInvalid) {
      document.getElementById(firstInvalid.name)?.focus();
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Card>
      <CardContent className="sm:px-8">
        <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="relative flex flex-col gap-5">
          {/* Honeypot: hidden from people and screen readers; bots fill it and the API drops the request. */}
          <input
            type="text"
            name="contact_hp"
            value={values.contact_hp}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] size-0 opacity-0"
          />
          {FIELDS.map((f) => (
            <FormField
              key={f.name}
              id={f.name}
              label={f.label}
              value={values[f.name]}
              maxLength={f.max}
              type={f.type}
              autoComplete={f.autoComplete}
              multiline={f.multiline}
              error={errors[f.name]}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          ))}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" size="lg" disabled={loading} className="group/swap w-full rounded-full px-8 sm:w-auto">
              {loading ? (
                <>
                  <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" />
                  Sending...
                </>
              ) : (
                <>
                  <SwapIcon icon={Send} direction="up-right" tone="current" />
                  {status === "error" ? "Try again" : "Send message"}
                </>
              )}
            </Button>
            <p className="text-small text-muted-foreground">
              <span aria-hidden className="text-highlight">
                *
              </span>{" "}
              Required
            </p>
          </div>

          <div role="status" aria-live="polite" className="min-h-6 text-small">
            {status === "success" && (
              <p className="flex items-center gap-2 text-highlight">
                <CircleCheck aria-hidden className="size-4 shrink-0" />
                Message sent. Thanks, I will get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 text-destructive">
                <CircleAlert aria-hidden className="size-4 shrink-0" />
                Could not send your message. Your text is still here, try again or email me directly.
              </p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
