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

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.GOOGLE_SHEETS_SECRET?.trim();

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Automated enquiry delivery is not configured in this environment yet. Your details were validated, but nothing was submitted. Please use the direct email link below or message us on WhatsApp.",
      },
      { status: 503 }
    );
  }

  const { data } = validation;

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      redirect: "follow",
      body: JSON.stringify({
        ...data,
        submittedAt: new Date().toISOString(),
        ...(webhookSecret ? { secret: webhookSecret } : {}),
      }),
    });

    const contentType = webhookResponse.headers.get("content-type") ?? "";
    const rawText = await webhookResponse.text();

    if (!webhookResponse.ok || !contentType.includes("application/json")) {
      if (process.env.NODE_ENV !== "production") {
        console.error(
          "[contact/route] Apps Script returned",
          webhookResponse.status,
          contentType
        );
      }
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "We could not record your enquiry right now. Please try again or reach us directly via email or WhatsApp.",
        },
        { status: 502 }
      );
    }

    let parsed: { ok?: boolean } = {};
    try {
      parsed = JSON.parse(rawText) as { ok?: boolean };
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "Unexpected response from the enquiry service. Please contact us via email or WhatsApp.",
        },
        { status: 502 }
      );
    }

    if (parsed.ok === false) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "We could not log your enquiry right now. Please contact us via email or WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        delivered: true,
        message:
          "Thank you. Your project enquiry has been received and we will respond within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "NETWORK_ERROR",
        message:
          "Unable to reach the enquiry service right now. Please email or message us on WhatsApp directly.",
      },
      { status: 502 }
    );
  }
}
