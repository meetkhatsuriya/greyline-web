"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";
import {
  budgetOptions,
  challengeOptions,
  countryOptions,
  industryOptions,
  serviceOptions,
  type Intent,
} from "@/lib/enquiry-options";
import { site } from "@/lib/site";
import ThemedSelect from "@/components/ui/ThemedSelect";

type Errors = Partial<Record<string, string>>;
type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  intent?: Intent;
  compact?: boolean;
  dark?: boolean;
  submitLabel?: string;
  defaultServices?: string[];
};

const ATTR_KEY = "gl_attribution";

export default function EnquiryForm({ intent: initialIntent = "contact", compact = false, dark = false, submitLabel, defaultServices = [] }: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef<number>(0);
  const [intent, setIntent] = useState<Intent>(initialIntent);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [services, setServices] = useState<string[]>(defaultServices);
  const [expanded, setExpanded] = useState(!compact);
  const [details, setDetails] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "success" || !successRef.current) return;
    const el = successRef.current;
    const top = el.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el.focus({ preventScroll: true });
  }, [status]);

  useEffect(() => {
    startedAt.current = Date.now();
    // Allow /contact?intent=discovery-call&service=... deep links
    const p = new URLSearchParams(window.location.search);
    const i = p.get("intent");
    if (i === "discovery-call" || i === "project" || i === "audit") setIntent(i);
    const svc = p.get("service");
    if (svc && (serviceOptions as readonly string[]).includes(svc)) setServices((s) => (s.includes(svc) ? s : [...s, svc]));
    const det = p.get("details");
    if (det) {
      setExpanded(true);
      setDetails(det.slice(0, 4000));
    }
  }, []);

  // One tone for the dark site; `dark` is kept for API compatibility.
  void dark;
  const tone = { field: "border-line text-ink placeholder:text-stone focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)]", label: "text-mute", help: "text-stone", chip: "border-line hover:border-stone hover:text-ink", chipOn: "bg-ink text-paper border-ink" };

  const fieldCls = `w-full scroll-mt-28 border-0 border-b bg-transparent px-0 py-3 text-base outline-none transition-[border-color,box-shadow] duration-300 ${tone.field} aria-[invalid=true]:border-ink aria-[invalid=true]:shadow-[0_1px_0_0_var(--color-ink)]`;
  const toggleService = (s: string) => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  function clientValidate(d: Record<string, unknown>): Errors {
    const e: Errors = {};
    if (!d.fullName || String(d.fullName).trim().length < 2) e.fullName = "Please enter your name";
    if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(d.email))) e.email = "Enter a valid email address";
    if (!d.company || !String(d.company).trim()) e.company = "Please enter your company name";
    if (intent === "audit" && !String(d.website ?? "").trim()) e.website = "We need your website to prepare the audit";
    if (!d.consent) e.consent = "Please confirm we can contact you";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(ev.currentTarget);
    let attribution: Record<string, string> | undefined;
    try {
      attribution = JSON.parse(sessionStorage.getItem(ATTR_KEY) ?? "null") ?? undefined;
    } catch {
      attribution = undefined;
    }
    const data = {
      intent,
      fullName: fd.get("fullName"),
      email: fd.get("email"),
      company: fd.get("company"),
      website: fd.get("website") ?? "",
      country: fd.get("country") ?? "",
      industry: fd.get("industry") ?? "",
      services,
      challenge: fd.get("challenge") ?? "",
      budget: fd.get("budget") ?? "",
      details: fd.get("details") ?? "",
      consent: fd.get("consent") === "on",
      companyFax: fd.get("companyFax") ?? "",
      startedAt: startedAt.current,
      attribution: { ...attribution, referrer: attribution?.referrer ?? (document.referrer || undefined) },
      pagePath: window.location.pathname,
    };

    const v = clientValidate(data);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("idle");
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string[]> };
      if (res.ok && json.ok) {
        setStatus("success");
        track(intent === "audit" ? "audit_request" : "generate_lead", { form_intent: intent, services: services.join("|"), budget: data.budget || undefined });
        return;
      }
      if (json.fieldErrors) {
        setErrors(Object.fromEntries(Object.entries(json.fieldErrors).map(([k, v]) => [k, v?.[0]])));
      }
      setStatus("error");
      setMessage(json.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className={`fade-rise border-t py-12 outline-none ${dark ? "border-line-dark" : "border-line"}`}>
        <span className="pop-in flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper">
          <Check className="h-5 w-5" />
        </span>
        <p className="font-display mt-8 text-display-sm leading-[1.05]">
          {intent === "audit" ? "Audit request received." : "Thank you, we've got it."}
        </p>
        <p className={`mt-4 max-w-md leading-relaxed ${tone.label}`}>
          {intent === "audit"
            ? "We'll review your details and reply within one business day to confirm the audit and anything else we need."
            : "We'll reply within one business day (Dubai time, GMT+4). Keep an eye on your inbox, including spam, just in case."}
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="fade-rise-fast mt-2 font-mono text-[0.78rem] text-ink"><span aria-hidden>— </span>{errors[k]}</p>
    ) : null;
  const a11y = (k: string) => ({ "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  const Label = ({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) => (
    <label id={`${htmlFor}-label`} htmlFor={htmlFor} className={`eyebrow block ${tone.label}`}>
      {children} {optional && <span className={`normal-case tracking-normal ${tone.help}`}>(optional)</span>}
    </label>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-9" aria-describedby={message ? `${uid}-form-msg` : undefined}>
      {/* Honeypot - hidden from people, tempting for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-fax`}>Company fax</label>
        <input id={`${uid}-fax`} name="companyFax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {initialIntent !== "audit" && (
        <fieldset>
          <legend className={`eyebrow mb-4 ${tone.label}`}>I&rsquo;d like to</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["project", "Start a project"],
                ["contact", "Ask a question"],
                ["discovery-call", "Book a discovery call"],
                ["audit", "Get a free audit"],
              ] as const
            ).map(([v, l]) => (
              <button
                key={v}
                type="button"
                onClick={() => setIntent(v)}
                aria-pressed={intent === v}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm transition-[color,border-color,background-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] active:duration-[140ms] ${intent === v ? tone.chipOn : tone.chip}`}
              >
                {l}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid grid-cols-1 gap-9 md:grid-cols-2">
        <div>
          <Label htmlFor={`${uid}-name`}>Full name</Label>
          <input id={`${uid}-name`} name="fullName" autoComplete="name" required className={fieldCls} {...a11y("fullName")} />
          {err("fullName")}
        </div>
        <div>
          <Label htmlFor={`${uid}-email`}>Business email</Label>
          <input id={`${uid}-email`} name="email" type="email" autoComplete="email" required className={fieldCls} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <Label htmlFor={`${uid}-company`}>Company name</Label>
          <input id={`${uid}-company`} name="company" autoComplete="organization" required className={fieldCls} {...a11y("company")} />
          {err("company")}
        </div>
        <div>
          <Label htmlFor={`${uid}-website`} optional={intent !== "audit"}>Website</Label>
          <input id={`${uid}-website`} name="website" inputMode="url" autoComplete="url" placeholder="yourcompany.com" className={fieldCls} {...a11y("website")} />
          {err("website")}
        </div>
      </div>

      {!expanded && (
        <button type="button" onClick={() => setExpanded(true)} className={`link-underline inline-flex min-h-11 items-center text-left text-sm ${tone.label}`}>
          + Add more detail (country, industry, budget, services)
        </button>
      )}

      {expanded && (
        <>
          <div className="grid grid-cols-1 gap-9 md:grid-cols-2">
            <div>
              <Label htmlFor={`${uid}-country`} optional>Country</Label>
              <ThemedSelect
                id={`${uid}-country`}
                name="country"
                ariaLabelledBy={`${uid}-country-label`}
                className={fieldCls}
                options={[{ value: "", label: "Select country" }, ...countryOptions.map((o) => ({ value: o, label: o }))]}
              />
            </div>
            <div>
              <Label htmlFor={`${uid}-industry`} optional>Industry</Label>
              <ThemedSelect
                id={`${uid}-industry`}
                name="industry"
                ariaLabelledBy={`${uid}-industry-label`}
                className={fieldCls}
                options={[{ value: "", label: "Select industry" }, ...industryOptions.map((o) => ({ value: o, label: o }))]}
              />
            </div>
            <div>
              <Label htmlFor={`${uid}-challenge`} optional>Main business challenge</Label>
              <ThemedSelect
                id={`${uid}-challenge`}
                name="challenge"
                ariaLabelledBy={`${uid}-challenge-label`}
                className={fieldCls}
                options={[{ value: "", label: "Select a challenge" }, ...challengeOptions.map((o) => ({ value: o, label: o }))]}
              />
            </div>
            <div>
              <Label htmlFor={`${uid}-budget`} optional>Monthly marketing budget</Label>
              <ThemedSelect
                id={`${uid}-budget`}
                name="budget"
                ariaLabelledBy={`${uid}-budget-label`}
                className={fieldCls}
                options={[{ value: "", label: "Select a range" }, ...budgetOptions.map((o) => ({ value: o, label: o }))]}
              />
            </div>
          </div>

          <fieldset>
            <legend className={`eyebrow mb-4 ${tone.label}`}>
              Services required <span className={`normal-case tracking-normal ${tone.help}`}>(optional, choose any)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {serviceOptions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleService(s)}
                  aria-pressed={services.includes(s)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm transition-[color,border-color,background-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] active:duration-[140ms] ${services.includes(s) ? tone.chipOn : tone.chip}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <Label htmlFor={`${uid}-details`} optional>Project details</Label>
            <textarea
              id={`${uid}-details`}
              name="details"
              rows={4}
              maxLength={4000}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="What are you trying to achieve, and by when?"
              className={`${fieldCls} resize-y`}
            />
          </div>
        </>
      )}

      <div>
        <label className={`flex cursor-pointer items-start gap-3 py-2 text-sm leading-relaxed ${tone.label}`}>
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 h-5 w-5 shrink-0 accent-white"
            {...a11y("consent")}
          />
          <span>
            I agree that Greyline Web may contact me about this enquiry, as described in the{" "}
            <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link>.
          </span>
        </label>
        {err("consent")}
      </div>

      {status === "error" && message && (
        <p id={`${uid}-form-msg`} role="alert" className="fade-rise-fast border border-ash/40 bg-bone px-4 py-3 font-mono text-[0.82rem] text-ink">
          {message}
          {site.contact.email && (
            <>
              {" "}
              <a href={`mailto:${site.contact.email}`} className="underline">{site.contact.email}</a>
            </>
          )}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex min-h-11 min-w-[13rem] items-center justify-center gap-3 rounded-full bg-ink px-7 py-4 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-paper transition-[background-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:bg-carbon active:scale-[0.98] active:duration-[140ms] disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            Sending <Loader2 className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            {submitLabel ?? (intent === "audit" ? "Request my free audit" : intent === "discovery-call" ? "Request a discovery call" : "Send enquiry")}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 group-focus-visible:rotate-45" />
          </>
        )}
      </button>
    </form>
  );
}
