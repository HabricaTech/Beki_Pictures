import { NextResponse } from "next/server";
import type { ContactSubmission } from "@/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactSubmission>;

    // Honeypot spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const fullName = body.fullName?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const eventDate = body.eventDate?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (phone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { error: "Please select the service you require." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please include a short message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    const resendKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL;

    // Option 1: Webhook forwarding (e.g., Formspree, Make, Zapier, custom endpoint)
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName,
          phone,
          service,
          eventDate: eventDate || "Not specified",
          message,
          source: "Beki Pictures Website",
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            error:
              "We could not deliver your inquiry right now. Please contact us via WhatsApp or phone.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message:
          "Thank you. Your inquiry has been received and Beki Pictures will respond shortly.",
      });
    }

    // Option 2: Resend email API
    if (resendKey && contactToEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Beki Pictures Website <onboarding@resend.dev>",
          to: [contactToEmail],
          subject: `New Inquiry: ${service} — ${fullName}`,
          text: [
            `Full Name: ${fullName}`,
            `Phone: ${phone}`,
            `Service: ${service}`,
            `Event Date: ${eventDate || "Not specified"}`,
            `Message:\n${message}`,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            error:
              "We could not deliver your email inquiry right now. Please reach us directly via WhatsApp or phone.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message:
          "Thank you. Your inquiry has been sent to Beki Pictures.",
      });
    }

    // Honest non-fake response when no mail/webhook provider is configured yet
    return NextResponse.json(
      {
        error:
          "Online form delivery is not yet connected to a mail service. Please use the WhatsApp Booking button or call +251 989 698 502 directly so your inquiry is received immediately.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your details and try again." },
      { status: 400 }
    );
  }
}
