"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Lock, Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Glass, MagneticButton } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { AMOUNT_OPTIONS, INTEREST_OPTIONS } from "@/lib/site";
import { enquirySchema } from "@/lib/validation";

type Values = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  investmentInterest: string;
  preferredAmount: string;
  message: string;
  consent: boolean;
  website: string;
};

const empty: Values = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  investmentInterest: "",
  preferredAmount: "",
  message: "",
  consent: false,
  website: "",
};

type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const r = enquirySchema.safeParse(v);
  if (r.success) return {};
  const out: Errors = {};
  for (const i of r.error.issues) {
    const k = i.path[0] as keyof Values;
    out[k] ??= i.message;
  }
  return out;
}

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-slate-400">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
          </motion.p>
        ) : hint ? (
          <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function EnquiryForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key] || errors[key]) setErrors((e) => ({ ...e, [key]: validate(next)[key] }));
  }
  const onChange =
    (key: keyof Values) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      update(key, e.target.value as never);
  const onBlur = (key: keyof Values) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validate(values)[key] }));
  };

  const inv = (k: keyof Values) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    const errs = validate(values);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(first)?.focus();
      return;
    }
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setReference(data.reference);
      setStatus("success");
      setValues(empty);
      setTouched({});
      setErrors({});
    } catch {
      setServerError("Network error - your enquiry was not sent. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section id="enquiry" className="relative py-24 sm:py-32">
      <div aria-hidden className="orb right-[5%] top-[20%] h-[480px] w-[480px] bg-electric/[0.12]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div>
            {/* Only "Investor Enquiry" text, no line */}
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-electric">
              Investor Enquiry
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-silver">
              Your Journey Into <span className="text-silver-blue">Innovation</span> Starts Here.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400">
              Interested in becoming part of AppFR? Submit your details and our team will contact you with the proposed
              investment information.
            </p>
          </div>
          <Reveal delay={0.2}>
            <ul className="mt-10 space-y-4 text-sm text-slate-400">
              {[
                "Submitting this form creates an enquiry only.",
                "It does not create an investment agreement or commit you to invest.",
                "No funds are accepted through this website.",
                "Your details are used only to respond to your enquiry.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" strokeWidth={1.6} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal y={40}>
          <Glass strong className="rounded-[2rem] p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[460px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
                    className="grid h-20 w-20 place-items-center rounded-full border border-electric/40 bg-electric/10 text-electric shadow-[0_0_60px_-8px_rgba(91,157,255,0.7)]"
                  >
                    <CheckCircle2 className="h-9 w-9" strokeWidth={1.5} aria-hidden />
                  </motion.span>
                  <h3 className="font-display text-silver mt-7 text-2xl font-semibold">Enquiry received</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                    Thank you. Your enquiry has been securely recorded and our team will contact you with the proposed
                    investment information.
                  </p>
                  <p className="mt-5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs tracking-wider text-slate-300">
                    Reference: <span className="font-medium text-white">{reference}</span>
                  </p>
                  <p className="mt-5 max-w-sm text-xs leading-relaxed text-slate-500">
                    This is an enquiry only. No investment agreement has been created and no funds have been accepted.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 text-sm text-electric underline-offset-4 hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-5 sm:grid-cols-2"
                  aria-busy={status === "loading"}
                >
                  <Field id="fullName" label="Full Name" error={errors.fullName}>
                    <input
                      id="fullName"
                      name="fullName"
                      autoComplete="name"
                      className="field"
                      placeholder="Your full name"
                      value={values.fullName}
                      onChange={onChange("fullName")}
                      onBlur={onBlur("fullName")}
                      maxLength={100}
                      {...inv("fullName")}
                    />
                  </Field>
                  <Field id="email" label="Email Address" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="field"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={onChange("email")}
                      onBlur={onBlur("email")}
                      maxLength={160}
                      {...inv("email")}
                    />
                  </Field>
                  <Field id="phone" label="Phone Number" error={errors.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="field"
                      placeholder="+91 00000 00000"
                      value={values.phone}
                      onChange={onChange("phone")}
                      onBlur={onBlur("phone")}
                      maxLength={24}
                      {...inv("phone")}
                    />
                  </Field>
                  <Field id="country" label="Country" error={errors.country}>
                    <input
                      id="country"
                      name="country"
                      autoComplete="country-name"
                      className="field"
                      placeholder="India"
                      value={values.country}
                      onChange={onChange("country")}
                      onBlur={onBlur("country")}
                      maxLength={80}
                      {...inv("country")}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field id="investmentInterest" label="Investment Interest" error={errors.investmentInterest}>
                      <select
                        id="investmentInterest"
                        name="investmentInterest"
                        className="field"
                        value={values.investmentInterest}
                        onChange={onChange("investmentInterest")}
                        onBlur={onBlur("investmentInterest")}
                        {...inv("investmentInterest")}
                      >
                        <option value="" disabled>
                          Select your interest
                        </option>
                        {INTEREST_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <fieldset className="sm:col-span-2" aria-describedby={errors.preferredAmount ? "preferredAmount-error" : undefined}>
                    <legend className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-slate-400">
                      Preferred Investment Amount
                    </legend>
                    <div id="preferredAmount" tabIndex={-1} className="flex flex-wrap gap-2.5">
                      {AMOUNT_OPTIONS.map((a) => {
                        const on = values.preferredAmount === a;
                        return (
                          <label
                            key={a}
                            className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-all focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-sky-300/80 ${
                              on
                                ? "border-electric/70 bg-electric/15 text-white shadow-[0_0_24px_-6px_rgba(91,157,255,0.7)]"
                                : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30"
                            }`}
                          >
                            <input
                              type="radio"
                              name="preferredAmount"
                              value={a}
                              checked={on}
                              onChange={() => update("preferredAmount", a)}
                              className="sr-only"
                            />
                            {a}
                          </label>
                        );
                      })}
                    </div>
                    {errors.preferredAmount && (
                      <p id="preferredAmount-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {errors.preferredAmount}
                      </p>
                    )}
                  </fieldset>

                  <div className="sm:col-span-2">
                    <Field id="message" label="Message (optional)" error={errors.message}>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="field resize-none"
                        placeholder="Tell us a little about your interest or any questions."
                        value={values.message}
                        onChange={onChange("message")}
                        onBlur={onBlur("message")}
                        maxLength={2000}
                        {...inv("message")}
                      />
                    </Field>
                  </div>

                  {/* honeypot — hidden from people and assistive tech */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input
                        tabIndex={-1}
                        autoComplete="off"
                        name="website"
                        value={values.website}
                        onChange={onChange("website")}
                      />
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-slate-400">
                      <input
                        id="consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        onBlur={onBlur("consent")}
                        aria-invalid={errors.consent ? true : undefined}
                        aria-describedby={errors.consent ? "consent-error" : undefined}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#5b9dff]"
                      />
                      <span>
                        I understand this is an enquiry only - not an investment agreement - that investment involves
                        risk, and that any investment is subject to formal documentation, due diligence and applicable
                        laws. I agree to be contacted about my enquiry per the{" "}
                        <a href="/privacy" target="_blank" className="text-electric underline-offset-4 hover:underline">
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p id="consent-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {errors.consent}
                      </p>
                    )}
                  </div>

                  {status === "error" && serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 sm:col-span-2"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {serverError}
                    </div>
                  )}

                  <div className="flex flex-col gap-4 sm:col-span-2">
                    <MagneticButton type="submit" variant="glow" disabled={status === "loading"} className="w-full !py-4">
                      {status === "loading" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Submitting securely…
                        </>
                      ) : (
                        <>
                          Submit Investment Enquiry <Send className="h-4 w-4" aria-hidden />
                        </>
                      )}
                    </MagneticButton>
                    <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-500">
                      <Lock className="h-3 w-3" aria-hidden /> Your details are transmitted securely and used only to respond to your enquiry.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Glass>
        </Reveal>
      </div>
    </section>
  );
}