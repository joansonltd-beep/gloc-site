# Booking submissions to Joanson™ Leads

Prepared receiver: https://script.google.com/u/0/home/projects/1dUTfvlJ45X-dDSoY8SjK0FCUabDsgI4FztMu7KDEdq6TSmqCejtKOPOQ/edit

The receiver opens only spreadsheet 1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s, tab Leads. It writes B:AE starting row 6, preserves all submitted values and consent evidence in Full record, and rejects unsigned or stale requests. Locking and Request ID prevent duplicate rows on retries. Visitor strings are written as literal text. GET exposes only a service health message.

## Activation (not done)

1. Obtain owner approval for Apps Script spreadsheet-write authorization and the signed web receiver deployment. Google's spreadsheet permission is broader than one file; this code pins the destination ID and does not read any other file. The spreadsheet itself remains private.
2. Set a unique random BOOKING_SHEET_WEBHOOK_SECRET as a Script Property and the matching encrypted Vercel server environment value. Never commit or log it.
3. Deploy the Apps Script as owner, reachable by Anyone so Vercel can send server requests. Public requests without the correct timestamped HMAC cannot write; there is no public read endpoint.
4. Set BOOKING_SHEET_WEBHOOK_URL to the deployed /exec URL in Vercel preview. This is a separate connection from the old LEAD_WEBHOOK_URL.
5. Test with an explicitly labelled synthetic row in preview, confirm field alignment and duplicate prevention, and confirm unsigned writes are refused. Never send a Google Ads conversion for this server test.
6. Only then deploy the booking change and configure Production. Request owner to test the form. Do not claim working until the live form submission is confirmed in the sheet.

Only booking entries are routed here. Other enquiry storage and the dashboard stay unchanged. Bookings return saved:true only after the receiver confirms the matching Request ID. Existing Ads success-only logic is preserved. Without the new configuration, the old behavior remains (including its unresolved save failure).

Rollback: remove BOOKING_SHEET_WEBHOOK_URL and redeploy, or revert this change. Existing rows are not deleted. Be aware the old Blob booking-save failure is not fixed by rollback.
