import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  subject?: string;
  offer?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const subject = body.subject?.trim();
    const message = body.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const submission = {
      name,
      email,
      company: body.company?.trim() || "",
      subject: subject || "Strategic Consultation",
      offer: body.offer?.trim() || "",
      message,
      submittedAt: new Date().toISOString(),
    };

    // Optional external webhook / Formspree / CRM forwarding when configured
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(submission),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          { error: "Failed to forward inquiry to notification service." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry received successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
