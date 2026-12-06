// Lead capture endpoint (spec.md §8).
// Receives a lead from the browser and forwards it to the webhook configured
// in LEAD_WEBHOOK_URL (Airtable / Google Sheet / Zapier / etc.). If no webhook
// is set, it logs and returns OK so the WhatsApp hand-off is never blocked.
//
// Basic spam protection: an oversized body, a malformed payload, or a filled
// honeypot field ("website" ,  hidden from humans) is dropped without
// forwarding. Bots still get an OK response so they don't retry.

import { parseQuoteRequest } from '@/lib/quote-request';
import { saveQuoteToSheet } from '@/lib/quote-sheet';
import { saveBrochureToSheet } from '@/lib/brochure-sheet';
import { parseBrochureRequest } from '@/lib/brochure-request';
import { sameOrigin } from '@/lib/dashboard/auth';
import { withinRateLimit } from '@/lib/dashboard/rate-limit';
import { saveEnquiry } from '@/lib/dashboard/lead-desk/workspace';
import { saveBookingToSheet } from '@/lib/booking-sheet';
import { parseEnquiry } from '@/lib/insurance-enquiry';
import { surveyLead } from '@/lib/market-survey';

const MAX_BODY_BYTES = 16_384;

function isSpam(lead: Record<string, unknown>): boolean {
  // The honeypot field is invisible to humans; anything in it is a bot.
  if (typeof lead.website === "string" && lead.website.trim() !== "")
    return true;

  // Every legitimate caller (forms + WhatsApp CTAs) sends a source string.
  if (
    typeof lead.source !== "string" ||
    lead.source.length === 0 ||
    lead.source.length > 100
  )
    return true;

  // The callback form always sends a name and a phone number.
  if (lead.source === "callback-form") {
    if (
      typeof lead.name !== "string" ||
      lead.name.trim().length === 0 ||
      lead.name.length > 200
    )
      return true;
    const phone =
      typeof lead.phone === "string" ? lead.phone.replace(/\D/g, "") : "";
    if (phone.length < 7 || phone.length > 15) return true;
  }

  return false;
}

export async function POST(request: Request): Promise<Response> {
  let lead: Record<string, unknown> | null = null;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES)
      return Response.json({ ok: true, forwarded: false });
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      lead = parsed as Record<string, unknown>;
    }
  } catch {
    lead = null;
  }

  if (!lead || isSpam(lead)) {
    return Response.json({ ok: true, forwarded: false });
  }
  delete lead.website; // strip the (empty) honeypot before forwarding

  // Flood protection: cap genuine (non-honeypot) submissions per IP so neither
  // the saved stores nor the webhook can be filled with junk. Generous enough
  // that a real caller never trips it; fails open on storage trouble.
  if (!(await withinRateLimit('lead', request, 20, 10 * 60 * 1000))) {
    return Response.json({ ok: false }, { status: 429 });
  }

  if (lead.source === 'website-quote-request') {
    if (!sameOrigin(request)) return Response.json({ok:false},{status:403});
    const quote=parseQuoteRequest(lead);
    if (!quote) return Response.json({ok:false},{status:400});
    try { await saveQuoteToSheet(quote); return Response.json({ok:true,saved:true},{status:201}); }
    catch { console.error('[quote-request] sheet save unavailable'); return Response.json({ok:false},{status:503}); }
  }

  if (lead.source === 'landing-brochure-request') {
    if (!sameOrigin(request)) return Response.json({ok:false},{status:403});
    const enquiry=parseBrochureRequest(lead);
    if (!enquiry) return Response.json({ok:false},{status:400});
    try { await saveBrochureToSheet(enquiry); return Response.json({ok:true,saved:true},{status:201}); }
    catch { console.error('[brochure-request] storage unavailable'); return Response.json({ok:false},{status:503}); }
  }

  if (lead.source === 'website-insurance-enquiry') {
    if (!sameOrigin(request)) return Response.json({ ok: false }, { status: 403 });
    const enquiry = parseEnquiry(lead);
    if (!enquiry) return Response.json({ ok: false }, { status: 400 });
    try {
      if (['Financial assessment request','Conversation request','Consultation request'].includes(enquiry.entry) && process.env.BOOKING_SHEET_WEBHOOK_URL) {
        await saveBookingToSheet(enquiry);
      } else {
        await saveEnquiry(enquiry);
      }
      return Response.json({ ok: true, saved: true }, { status: 201 });
    } catch (error) {
      // Log only fixed diagnostic categories, never submitted details or credentials.
      const message = error instanceof Error ? error.message : '';
      const category = /credentials|token|oidc/i.test(message) ? 'storage-authentication'
        : /403|forbidden|access denied/i.test(message) ? 'storage-permission'
        : /cache|max.?age/i.test(message) ? 'storage-cache-setting'
        : /fetch|network|timeout/i.test(message) ? 'storage-connection'
        : /precondition|conflict/i.test(message) ? 'storage-conflict' : 'storage-unavailable';
      let detail = message;
      for (const value of Object.values(enquiry)) {
        if (typeof value === 'string' && value.length > 3) detail = detail.split(value).join('[redacted]');
      }
      for (const [key, value] of Object.entries(process.env)) {
        if (/TOKEN|PASSWORD|SECRET|KEY/.test(key) && value && value.length > 3) detail = detail.split(value).join('[redacted]');
      }
      detail = detail.replace(/https?:\/\/[^\s]+/g, '[url]').slice(0, 500);
      console.error('[enquiry] save failed', { category, detail });
      return Response.json({ ok: false }, { status: 503 });
    }
  }

  if (lead.source === 'jamaica-market-survey') {
    lead = surveyLead(lead);
    if (!lead) return Response.json({ ok: false, forwarded: false }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;

  if (!webhook) {
    // No endpoint configured yet. Log so it's visible during development.
    console.info("[lead] forwarding is not configured");
    return Response.json({ ok: true, forwarded: false });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    return Response.json(
      { ok: response.ok, forwarded: response.ok },
      { status: response.ok ? 200 : 502 },
    );
  } catch (err) {
    console.error("[lead] failed to forward to webhook:", err);
    // Still return OK: the visitor's WhatsApp hand-off must not depend on this.
    return Response.json({ ok: true, forwarded: false });
  }
}
