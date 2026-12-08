"use client";

import { type FormEvent, useId, useRef, useState } from "react";
import { track } from "@vercel/analytics";

export type LeadFormSource =
  | "contact"
  | "sitecore-migration-review"
  | "chatbot-project"
  | "chatbot-sitecore-migration"
  | "chatbot-website-review";

type LeadFormProps = { source: LeadFormSource; initialMessage?: string };

export default function LeadForm({ source, initialMessage = "" }: LeadFormProps) {
  const id = useId();
  const isReview = source === "sitecore-migration-review" || source === "chatbot-sitecore-migration";
  const isWebsiteReview = source === "chatbot-website-review";
  const compact = source.startsWith("chatbot-");
  const submitting = useRef(false);
  const started = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  function record(event: "lead_form_started" | "lead_form_submitted") {
    // Conversion analytics must never interrupt enquiry delivery or include PII.
    try { track(event, { source }); } catch { /* analytics is optional */ }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const params = new URLSearchParams(window.location.search);
    submitting.current = true;
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: AbortSignal.timeout(40_000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          source,
          utm_source: params.get("utm_source"),
          utm_campaign: params.get("utm_campaign"),
        }),
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok === true) {
        setStatus("sent");
        record("lead_form_submitted");
        return;
      }

      if ([400, 413, 429, 502, 503].includes(response.status) && typeof result?.message === "string") {
        setError(result.message);
        setStatus("idle");
        return;
      }

      if (response.status >= 500) {
        setError("The enquiry service is temporarily unavailable. Your details are still here. Please try again later.");
        setStatus("idle");
        return;
      }
    } catch {
      // Keep the form filled so the visitor can retry.
    } finally {
      submitting.current = false;
    }

    setError("We couldn’t submit your request. Please try again.");
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <p className="alert alert-success mb-0" role="status">
        Thanks, your request was sent. We’ll reply to the email address you provided.
      </p>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit} onFocus={() => {
      if (!started.current) {
        started.current = true;
        record("lead_form_started");
      }
    }} aria-busy={status === "sending"}>
      <fieldset className="row g-3" disabled={status === "sending"}>
        <div className="col-sm-6">
          <label className="form-label" htmlFor={`${id}-name`}>Name</label>
          <input
            className="form-control"
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>
        <div className="col-sm-6">
          <label className="form-label" htmlFor={`${id}-email`}>Email</label>
          <input
            className="form-control"
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor={`${id}-company`}>Company (optional)</label>
          <input className="form-control" id={`${id}-company`} name="company" autoComplete="organization" maxLength={150} />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor={`${id}-message`}>
            {isReview ? "What are you planning to migrate?" : isWebsiteReview ? "What would you like us to review?" : "How can we help?"}
          </label>
          <textarea
            className="form-control"
            id={`${id}-message`}
            name="message"
            defaultValue={initialMessage.slice(0, 3000)}
            rows={3}
            maxLength={3000}
            placeholder={isReview ? "Your current Sitecore version and biggest migration question" : undefined}
            required
          />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor={`${id}-website`}>Website (optional)</label>
          <input
            className="form-control"
            id={`${id}-website`}
            name="website"
            inputMode="url"
            autoComplete="url"
            maxLength={300}
            placeholder="example.com"
          />
        </div>
        <div hidden aria-hidden="true">
          <label htmlFor={`${id}-fax`}>Leave this field empty</label>
          <input id={`${id}-fax`} name="fax" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="col-12">
          {error && <p className="alert alert-danger" role="alert">{error}</p>}
          <button className="btn btn-brand-primary" type="submit">
            {status === "sending" ? "Sending…" : "Send request"}
          </button>
        </div>
      </fieldset>
      <p className="small text-muted mt-3 mb-0">
        We use your contact details to follow up on this request. Please do not include passwords or other confidential information.
      </p>
    </form>
  );
}
