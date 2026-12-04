import 'server-only';
import { createHmac } from 'node:crypto';
import { bookingConsent, enquiryConsent, type parseEnquiry } from '@/lib/insurance-enquiry';

type Enquiry = NonNullable<ReturnType<typeof parseEnquiry>>;

export async function saveBookingToSheet(enquiry: Enquiry) {
  const url = process.env.BOOKING_SHEET_WEBHOOK_URL;
  const secret = process.env.BOOKING_SHEET_WEBHOOK_SECRET;
  if (!url || !secret) throw new Error('Booking sheet is not configured');
  const endpoint = new URL(url);
  if (endpoint.protocol !== 'https:' || endpoint.hostname !== 'script.google.com' || !/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname)) throw new Error('Invalid booking sheet endpoint');
  const timestamp = Date.now();
  const consentText = 'bookingFormVersion' in enquiry && enquiry.bookingFormVersion === 2 ? bookingConsent : enquiryConsent;
  const payload = JSON.stringify({...enquiry,consentText});
  const signature = createHmac('sha256',secret).update(`${timestamp}.${payload}`).digest('hex');
  const response = await fetch(endpoint,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({timestamp,payload,signature}),
    cache:'no-store',signal:AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error('Booking sheet request failed');
  const result = await response.json();
  if (result.ok !== true || result.saved !== true || result.requestId !== enquiry.requestId) throw new Error('Booking sheet did not confirm saving');
}
