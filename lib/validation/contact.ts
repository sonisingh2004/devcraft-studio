export const PROJECT_TYPES = [
  "Custom Website Development",
  "Full Stack Web Application",
  "SaaS Product Development",
  "E-commerce / Marketplace",
  "Admin Panel & Internal Dashboard",
  "Business Automation Solution",
  "Website Redesign & Maintenance",
] as const;

export const BUDGET_RANGES = [
  "Under ₹10,000",
  "₹10,000 – ₹15,000",
  "₹15,000 – ₹20,000",
  "₹20,000+",
  "Not yet defined — need scoping",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediate (within 2–4 weeks)",
  "1–2 months",
  "3–4 months",
  "Flexible / Phased roadmap",
] as const;

export interface ContactPayload {
  fullName: string;
  businessEmail: string;
  contactNumber: string;
  companyName: string;
  projectType: string;
  estimatedBudget: string;
  expectedTimeline: string;
  projectDescription: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHAR_PATTERN = /^[+]?[\d\s()-]+$/;

export function validateContactPayload(
  raw: Partial<Record<keyof ContactPayload, unknown>>
): {
  valid: boolean;
  data: ContactPayload;
  errors: ContactFieldErrors;
} {
  const data: ContactPayload = {
    fullName: typeof raw.fullName === "string" ? raw.fullName.trim() : "",
    businessEmail:
      typeof raw.businessEmail === "string" ? raw.businessEmail.trim() : "",
    contactNumber:
      typeof raw.contactNumber === "string" ? raw.contactNumber.trim() : "",
    companyName:
      typeof raw.companyName === "string" ? raw.companyName.trim() : "",
    projectType:
      typeof raw.projectType === "string" ? raw.projectType.trim() : "",
    estimatedBudget:
      typeof raw.estimatedBudget === "string" ? raw.estimatedBudget.trim() : "",
    expectedTimeline:
      typeof raw.expectedTimeline === "string" ? raw.expectedTimeline.trim() : "",
    projectDescription:
      typeof raw.projectDescription === "string"
        ? raw.projectDescription.trim()
        : "",
  };

  const errors: ContactFieldErrors = {};

  if (data.fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!EMAIL_PATTERN.test(data.businessEmail)) {
    errors.businessEmail = "Please enter a valid business email address.";
  }

  const digitCount = data.contactNumber.replace(/\D/g, "").length;
  if (
    !PHONE_CHAR_PATTERN.test(data.contactNumber) ||
    digitCount < 7 ||
    digitCount > 15
  ) {
    errors.contactNumber =
      "Please enter a valid phone or WhatsApp number (7–15 digits).";
  }

  if (data.companyName.length < 2) {
    errors.companyName = "Please enter your company or organization name.";
  }

  if (!PROJECT_TYPES.includes(data.projectType as (typeof PROJECT_TYPES)[number])) {
    errors.projectType = "Please select the type of project you are planning.";
  }

  if (
    !BUDGET_RANGES.includes(
      data.estimatedBudget as (typeof BUDGET_RANGES)[number]
    )
  ) {
    errors.estimatedBudget = "Please select an estimated budget range.";
  }

  if (
    !TIMELINE_OPTIONS.includes(
      data.expectedTimeline as (typeof TIMELINE_OPTIONS)[number]
    )
  ) {
    errors.expectedTimeline = "Please select your expected timeline.";
  }

  if (data.projectDescription.length < 20) {
    errors.projectDescription =
      "Please share at least 20 characters describing your goals, users, or scope.";
  } else if (data.projectDescription.length > 4000) {
    errors.projectDescription =
      "Project description must be 4,000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    data,
    errors,
  };
}
