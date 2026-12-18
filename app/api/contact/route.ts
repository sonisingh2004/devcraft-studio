import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/validation/contact";

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Invalid request payload. Please try submitting again.",
      },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields before submitting.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Automated email delivery is not configured in this environment yet. Your inquiry details were validated, but no email was sent. Please use the direct email link below to send your brief.",
      },
      { status: 503 }
    );
  }

  const { data } = validation;

  const textBody = [
    `New Project Inquiry — DevCraft Studio`,
    ``,
    `Full Name: ${data.fullName}`,
    `Business Email: ${data.businessEmail}`,
    `Company: ${data.companyName}`,
    `Project Type: ${data.projectType}`,
    `Estimated Budget: ${data.estimatedBudget}`,
    `Expected Timeline: ${data.expectedTimeline}`,
    ``,
    `Project Description:`,
    data.projectDescription,
  ].join("\n");

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.businessEmail,
        subject: `[Project Inquiry] ${data.companyName} — ${data.projectType}`,
        text: textBody,
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "We could not deliver your inquiry right now. Please try again or email us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: true,
        message:
          "Thank you. Your project inquiry has been received and we will respond within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "NETWORK_ERROR",
        message:
          "Unable to reach the email delivery service. Please email us directly while we look into this.",
      },
      { status: 502 }
    );
  }
}
