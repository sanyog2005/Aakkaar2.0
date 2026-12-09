"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { inquiryTypes } from "@/content/site";
import { submitInquiry, type Inquiry } from "@/lib/inquiry";

type Field = keyof Inquiry;

const empty: Inquiry = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

function validate(values: Inquiry) {
  const errors: Partial<Record<Field, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email we can reply to.";
  }
  if (!values.projectType) errors.projectType = "Choose a project type.";
  if (values.message.trim().length < 12) {
    errors.message = "A few sentences about the site or the household are enough.";
  }
  return errors;
}

export function InquiryForm() {
  const [values, setValues] = useState<Inquiry>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFailed(false);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitInquiry({
        name: values.name.trim(),
        email: values.email.trim(),
        projectType: values.projectType,
        message: values.message.trim(),
      });
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="border border-line px-6 py-8">
        <p className="text-[11px] tracking-[0.18em] text-stone uppercase">Received on the sheet</p>
        <p className="mt-4 font-serif text-4xl tracking-[-0.03em]">Thank you, {values.name.trim()}.</p>
        <p className="mt-3 text-sm tracking-[0.14em] text-stone uppercase">{values.projectType}</p>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          This preview confirms the note and does not deliver it. When an inbox is connected, a message like this will reach the studio.
        </p>
        <button
          type="button"
          className="mt-8 border border-ink px-6 py-3 text-[11px] tracking-[0.18em] uppercase"
          onClick={() => {
            setValues(empty);
            setSent(false);
          }}
        >
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <Field label="Name" index="01" error={errors.name} id="inquiry-name">
        <input
          id="inquiry-name"
          name="name"
          autoComplete="name"
          value={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "inquiry-name-error" : undefined}
          onChange={(event) => update("name", event.target.value)}
          className="w-full border-b border-line bg-transparent py-3 outline-none"
        />
      </Field>
      <Field label="Email" index="02" error={errors.email} id="inquiry-email">
        <input
          id="inquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "inquiry-email-error" : undefined}
          onChange={(event) => update("email", event.target.value)}
          className="w-full border-b border-line bg-transparent py-3 outline-none"
        />
      </Field>
      <Field label="The work" index="03" error={errors.projectType} id="inquiry-type" group>
        <div
          id="inquiry-type"
          role="radiogroup"
          aria-labelledby="inquiry-type-label"
          aria-invalid={Boolean(errors.projectType)}
          aria-describedby={errors.projectType ? "inquiry-type-error" : undefined}
          className="grid gap-2 sm:grid-cols-2"
        >
          {inquiryTypes.map((type, index) => {
            const selected = values.projectType === type;
            return (
              <label
                key={type}
                className={`flex cursor-pointer items-center gap-3 border px-3 py-3 text-sm has-[:focus-visible]:border-clay ${selected ? "border-ink bg-paper-deep" : "border-line"}`}
              >
                <input
                  type="radio"
                  name="projectType"
                  value={type}
                  checked={selected}
                  onChange={() => update("projectType", type)}
                  className="sr-only"
                />
                <span className={`block h-4 w-px ${selected ? "bg-clay" : "bg-line"}`} aria-hidden="true" />
                <span className="text-[11px] tracking-[0.16em] text-stone">0{index + 1}</span>
                {type}
              </label>
            );
          })}
        </div>
      </Field>
      <Field label="The note" index="04" error={errors.message} id="inquiry-message">
        <textarea
          id="inquiry-message"
          name="message"
          rows={5}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
          className="w-full resize-y border-b border-line bg-transparent py-3 outline-none"
        />
      </Field>
      {failed ? (
        <p role="alert" className="text-sm text-clay">
          Something went wrong. Try again in a moment.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className="bg-ink px-8 py-4 text-[11px] tracking-[0.2em] text-paper uppercase transition-colors hover:bg-clay disabled:opacity-60"
      >
        {submitting ? "Sending" : "Send the note"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  index,
  error,
  group = false,
  children,
}: {
  id: string;
  label: string;
  index?: string;
  error?: string;
  group?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-line pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <label id={`${id}-label`} htmlFor={group ? undefined : id} className="eyebrow">
          {label}
        </label>
        {index ? <span className="text-[11px] tracking-[0.16em] text-stone">{index}</span> : null}
      </div>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}
