"use client";

import { FormEvent, useState, type HTMLAttributes } from "react";
import { trackEvent } from "@/lib/tracking";

type FormState = {
  establishmentName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  message: string;
  consent: boolean;
  website: string;
  submittedAt: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  establishmentName: "",
  contactName: "",
  email: "",
  phone: "",
  address: "",
  message: "",
  consent: false,
  website: "",
  submittedAt: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.establishmentName.trim()) {
    errors.establishmentName = "Le nom de l'établissement est requis.";
  }

  if (!form.contactName.trim()) {
    errors.contactName = "Le nom du contact est requis.";
  }

  if (!form.email.trim()) {
    errors.email = "L'email est requis.";
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = "Saisissez un email valide.";
  }

  if (!form.message.trim()) {
    errors.message = "Le message est requis.";
  }

  if (!form.consent) {
    errors.consent = "Le consentement est obligatoire.";
  }

  return errors;
}

export function BarsContactForm() {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    submittedAt: String(Date.now())
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }

      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Vérifiez les champs du formulaire.");
      trackEvent("bars_lead_submit_error", { reason: "validation" });
      return;
    }

    setSubmitting(true);
    setErrors({});
    setStatus("idle");
    setFeedback("");

    try {
      const response = await fetch("/api/bars-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(result.message ?? "Une erreur est survenue. Réessayez.");
        trackEvent("bars_lead_submit_error", { reason: "api" });
        return;
      }

      setStatus("success");
      trackEvent("bars_lead_submit_success", { source: "bars_form" });
      setFeedback(
        result.message ??
          "Merci, votre demande a bien été envoyée. Nous revenons vers vous rapidement."
      );
      setForm({
        ...initialState,
        submittedAt: String(Date.now())
      });
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback("Impossible d'envoyer le formulaire pour le moment.");
      trackEvent("bars_lead_submit_error", { reason: "network" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card space-y-6 p-6 sm:p-8"
      noValidate
      aria-busy={submitting}
    >
      <div className="rounded-2xl border border-white/10 bg-backgroundAlt/55 px-4 py-3 text-sm text-muted">
        Remplissez ce formulaire pour être recontacté par Nocturne.
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Nom de l'établissement"
          name="establishmentName"
          required
          value={form.establishmentName}
          autoComplete="organization"
          error={errors.establishmentName}
          onChange={(value) => updateField("establishmentName", value)}
        />
        <FormField
          label="Nom du contact"
          name="contactName"
          required
          value={form.contactName}
          autoComplete="name"
          error={errors.contactName}
          onChange={(value) => updateField("contactName", value)}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          required
          value={form.email}
          autoComplete="email"
          error={errors.email}
          onChange={(value) => updateField("email", value)}
        />
        <FormField
          label="Téléphone (optionnel)"
          name="phone"
          type="tel"
          inputMode="tel"
          value={form.phone}
          autoComplete="tel"
          error={errors.phone}
          onChange={(value) => updateField("phone", value)}
        />
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={(event) => updateField("website", event.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <input
        type="hidden"
        name="submittedAt"
        value={form.submittedAt}
        readOnly
      />

      <FormField
        label="Quartier / Adresse (optionnel)"
        name="address"
        value={form.address}
        autoComplete="street-address"
        error={errors.address}
        onChange={(value) => updateField("address", value)}
      />

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-semibold text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="w-full rounded-2xl border border-border bg-backgroundAlt/70 px-4 py-3 text-base"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-red-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-border/90 bg-backgroundAlt/65 p-4">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          checked={form.consent}
          onChange={(event) => updateField("consent", event.target.checked)}
          className="mt-1 h-4 w-4 rounded border-border bg-backgroundAlt"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <label htmlFor="consent" className="text-sm leading-relaxed text-muted">
          J&apos;accepte d&apos;être recontacté par Nocturne.
        </label>
      </div>
      {errors.consent ? (
        <p id="consent-error" className="-mt-3 text-sm text-red-300">
          {errors.consent}
        </p>
      ) : null}

      {status === "success" ? (
        <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3">
          <p className="text-sm font-semibold text-emerald-200">Demande envoyée</p>
          <p className="mt-1 text-sm text-emerald-100/90">
            Merci, nous revenons vers vous rapidement par email.
          </p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="cta-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Envoi en cours...
          </span>
        ) : (
          "Envoyer ma demande"
        )}
      </button>

      <p
        className={`text-sm ${
          status === "error" ? "text-red-300" : status === "success" ? "text-emerald-300" : "text-muted"
        }`}
        role="status"
        aria-live="polite"
      >
        {status === "success"
          ? "Vous pouvez envoyer une autre demande si besoin."
          : feedback || "Nous vous recontactons après réception de votre demande."}
      </p>
    </form>
  );
}

type FormFieldProps = {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function FormField({
  label,
  name,
  required = false,
  type = "text",
  inputMode,
  autoComplete,
  value,
  error,
  onChange
}: FormFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-semibold text-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        inputMode={inputMode}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-border bg-backgroundAlt/70 px-4 py-3 text-base"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <p id={errorId} className="text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
