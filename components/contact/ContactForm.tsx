"use client";

import { useId, useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/agency";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  TIMELINE_OPTIONS,
  validateContactPayload,
  type ContactFieldErrors,
  type ContactPayload,
} from "@/lib/validation/contact";
import { Button } from "@/components/ui/Button";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  MailIcon,
} from "@/components/ui/Icons";

const INITIAL_VALUES: ContactPayload = {
  fullName: "",
  businessEmail: "",
  contactNumber: "",
  companyName: "",
  projectType: "",
  estimatedBudget: "",
  expectedTimeline: "",
  projectDescription: "",
};

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; mailtoHref: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const baseId = useId();
  const [values, setValues] = useState<ContactPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  const fieldId = (name: keyof ContactPayload) => `${baseId}-${name}`;
  const errorId = (name: keyof ContactPayload) => `${baseId}-${name}-error`;

  function updateField<K extends keyof ContactPayload>(
    key: K,
    value: ContactPayload[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function buildMailtoHref(payload: ContactPayload) {
    const subject = encodeURIComponent(
      `Project Inquiry: ${payload.companyName} — ${payload.projectType}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${payload.fullName}`,
        `Business Email: ${payload.businessEmail}`,
        `Contact Number: ${payload.contactNumber}`,
        `Company: ${payload.companyName}`,
        `Project Type: ${payload.projectType}`,
        `Estimated Budget: ${payload.estimatedBudget}`,
        `Expected Timeline: ${payload.expectedTimeline}`,
        ``,
        `Project Description:`,
        payload.projectDescription,
      ].join("\n")
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactPayload(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmission({
        status: "error",
        message: "Please complete the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});
    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        errors?: ContactFieldErrors;
      };

      if (response.ok && result.ok) {
        setSubmission({
          status: "success",
          message:
            result.message ||
            "Your inquiry has been sent. We will reply within one business day.",
        });
        setValues(INITIAL_VALUES);
        return;
      }

      if (result.errors) {
        setErrors(result.errors);
      }

      if (result.code === "EMAIL_NOT_CONFIGURED") {
        setSubmission({
          status: "unconfigured",
          message:
            result.message ||
            "Email delivery is not configured in this environment yet.",
          mailtoHref: buildMailtoHref(validation.data),
        });
        return;
      }

      setSubmission({
        status: "error",
        message:
          result.message ||
          "Something went wrong while sending your inquiry. Please try again.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "Network error while submitting the form. Please try again or email us directly.",
      });
    }
  }

  if (submission.status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-subtle/60 p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <h2 className="font-display text-2xl text-ink">Inquiry Received</h2>
            <p className="mt-2 text-sm leading-[1.7] text-ink-secondary">
              {submission.message}
            </p>
            <button
              type="button"
              onClick={() => setSubmission({ status: "idle" })}
              className="mt-5 inline-flex items-center rounded-[4px] border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-subtle cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-2 block w-full rounded-[8px] border bg-canvas/35 px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-[border-color,background-color,box-shadow] duration-150 focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submission.status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[4px] border border-[#9F2D2D]/30 bg-[#FDF2F2] p-4 text-sm text-[#7B2020]"
        >
          <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submission.message}</span>
        </div>
      ) : null}

      {submission.status === "unconfigured" ? (
        <div
          role="status"
          className="rounded-[4px] border border-[#9A5B13]/30 bg-[#FBF2E6] p-5 text-sm text-ink"
        >
          <div className="flex items-start gap-3">
            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5B13]" />
            <div>
              <p className="font-medium text-ink">
                Enquiry Delivery Not Yet Configured
              </p>
              <p className="mt-1 text-xs leading-[1.6] text-ink-secondary">
                {submission.message}
              </p>
              <a
                href={submission.mailtoHref}
                className="mt-3 inline-flex items-center gap-2 rounded-[4px] border border-border-strong bg-surface px-3.5 py-2 text-xs font-medium text-accent hover:border-accent"
              >
                <MailIcon className="h-3.5 w-3.5" />
                <span>Open Pre-Filled Email in Your Mail App</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("fullName")}
            className="block text-sm font-medium text-ink"
          >
            Full Name <span className="text-accent">*</span>
          </label>
          <input
            id={fieldId("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Alex Morgan"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? errorId("fullName") : undefined}
            className={`${inputBase} ${
              errors.fullName ? "border-[#9F2D2D]" : "border-border-strong"
            }`}
          />
          {errors.fullName ? (
            <p
              id={errorId("fullName")}
              className="mt-1.5 text-xs text-[#9F2D2D]"
            >
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("businessEmail")}
            className="block text-sm font-medium text-ink"
          >
            Business Email <span className="text-accent">*</span>
          </label>
          <input
            id={fieldId("businessEmail")}
            name="businessEmail"
            type="email"
            autoComplete="email"
            required
            placeholder="alex@company.com"
            value={values.businessEmail}
            onChange={(e) => updateField("businessEmail", e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={
              errors.businessEmail ? errorId("businessEmail") : undefined
            }
            className={`${inputBase} ${
              errors.businessEmail
                ? "border-[#9F2D2D]"
                : "border-border-strong"
            }`}
          />
          {errors.businessEmail ? (
            <p
              id={errorId("businessEmail")}
              className="mt-1.5 text-xs text-[#9F2D2D]"
            >
              {errors.businessEmail}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("contactNumber")}
            className="block text-sm font-medium text-ink"
          >
            Contact Number <span className="text-accent">*</span>
          </label>
          <input
            id={fieldId("contactNumber")}
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+91 98765 43210"
            value={values.contactNumber}
            onChange={(e) => updateField("contactNumber", e.target.value)}
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={
              errors.contactNumber ? errorId("contactNumber") : undefined
            }
            className={`${inputBase} ${
              errors.contactNumber ? "border-[#9F2D2D]" : "border-border-strong"
            }`}
          />
          {errors.contactNumber ? (
            <p
              id={errorId("contactNumber")}
              className="mt-1.5 text-xs text-[#9F2D2D]"
            >
              {errors.contactNumber}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("companyName")}
            className="block text-sm font-medium text-ink"
          >
            Company Name <span className="text-accent">*</span>
          </label>
          <input
            id={fieldId("companyName")}
            name="companyName"
            type="text"
            autoComplete="organization"
            required
            placeholder="Northstar Industrial Ltd."
            value={values.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? errorId("companyName") : undefined
            }
            className={`${inputBase} ${
              errors.companyName ? "border-[#9F2D2D]" : "border-border-strong"
            }`}
          />
          {errors.companyName ? (
            <p
              id={errorId("companyName")}
              className="mt-1.5 text-xs text-[#9F2D2D]"
            >
              {errors.companyName}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("projectType")}
            className="block text-sm font-medium text-ink"
          >
            Project Type <span className="text-accent">*</span>
          </label>
          <div className="relative">
            <select
              id={fieldId("projectType")}
              name="projectType"
              required
              value={values.projectType}
              onChange={(e) => updateField("projectType", e.target.value)}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={
                errors.projectType ? errorId("projectType") : undefined
              }
              className={`${inputBase} appearance-none pr-10 ${
                errors.projectType ? "border-[#9F2D2D]" : "border-border-strong"
              }`}
            >
              <option value="">Select project type</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            >
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {errors.projectType ? (
            <p
              id={errorId("projectType")}
              className="mt-1.5 text-xs text-[#9F2D2D]"
            >
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("estimatedBudget")}
            className="block text-sm font-medium text-ink"
          >
            Estimated Budget <span className="text-accent">*</span>
          </label>
          <div className="relative">
            <select
              id={fieldId("estimatedBudget")}
              name="estimatedBudget"
              required
              value={values.estimatedBudget}
              onChange={(e) => updateField("estimatedBudget", e.target.value)}
              aria-invalid={Boolean(errors.estimatedBudget)}
              aria-describedby={
                errors.estimatedBudget ? errorId("estimatedBudget") : undefined
              }
              className={`${inputBase} appearance-none pr-10 ${
                errors.estimatedBudget
                  ? "border-[#9F2D2D]"
                  : "border-border-strong"
              }`}
            >
              <option value="">Select budget range</option>
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            >
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {errors.estimatedBudget ? (
            <p
              id={errorId("estimatedBudget")}
              className="mt-1.5 text-xs text-[#9F2D2D]"
            >
              {errors.estimatedBudget}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor={fieldId("expectedTimeline")}
          className="block text-sm font-medium text-ink"
        >
          Expected Timeline <span className="text-accent">*</span>
        </label>
        <div className="relative">
          <select
            id={fieldId("expectedTimeline")}
            name="expectedTimeline"
            required
            value={values.expectedTimeline}
            onChange={(e) => updateField("expectedTimeline", e.target.value)}
            aria-invalid={Boolean(errors.expectedTimeline)}
            aria-describedby={
              errors.expectedTimeline ? errorId("expectedTimeline") : undefined
            }
            className={`${inputBase} appearance-none pr-10 ${
              errors.expectedTimeline
                ? "border-[#9F2D2D]"
                : "border-border-strong"
            }`}
          >
            <option value="">Select expected timeline</option>
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {errors.expectedTimeline ? (
          <p
            id={errorId("expectedTimeline")}
            className="mt-1.5 text-xs text-[#9F2D2D]"
          >
            {errors.expectedTimeline}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={fieldId("projectDescription")}
          className="block text-sm font-medium text-ink"
        >
          Project Description <span className="text-accent">*</span>
        </label>
        <textarea
          id={fieldId("projectDescription")}
          name="projectDescription"
          rows={5}
          required
          placeholder="Tell us what you are building, who will use it, key workflows or integrations, and any existing constraints."
          value={values.projectDescription}
          onChange={(e) => updateField("projectDescription", e.target.value)}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={
            errors.projectDescription
              ? errorId("projectDescription")
              : undefined
          }
          className={`${inputBase} resize-y ${
            errors.projectDescription
              ? "border-[#9F2D2D]"
              : "border-border-strong"
          }`}
        />
        {errors.projectDescription ? (
          <p
            id={errorId("projectDescription")}
            className="mt-1.5 text-xs text-[#9F2D2D]"
          >
            {errors.projectDescription}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          We review every inquiry directly and respond {SITE_CONFIG.responseSla.toLowerCase()}.
        </p>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submission.status === "submitting"}
        >
          {submission.status === "submitting" ? (
            <span>Sending Inquiry...</span>
          ) : (
            <>
              <span>Submit Project Inquiry</span>
              <ArrowRightIcon className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
