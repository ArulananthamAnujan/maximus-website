import { NextResponse } from "next/server";

/**
 * Lead capture endpoint.
 *
 * Every form on the site posts here. To connect the CRM or a Google Sheet
 * (plan, p.17), set LEAD_WEBHOOK_URL in the environment — the payload is
 * forwarded there as JSON. Without it, leads are logged to the server so
 * nothing is lost during staging.
 */
export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  // Honeypot: real users never fill this in.
  if (typeof payload.company === "string" && payload.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(payload.name ?? "").trim();
  const phone = String(payload.phone ?? "").trim();
  if (!name || !phone) {
    return NextResponse.json({ ok: false, error: "Name and phone are required" }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      // The student should still reach the thank-you page; alert the team instead.
      console.error("[lead] webhook delivery failed", err);
    }
  } else {
    console.info("[lead] no LEAD_WEBHOOK_URL set — lead logged only:", payload);
  }

  return NextResponse.json({ ok: true });
}
