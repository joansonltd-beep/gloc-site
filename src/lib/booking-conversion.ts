type GoogleWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

const sent = new Set<string>();

// Call only after the server confirms the dashboard record was saved.
// requestId is also the private lead record ID, not a name or contact detail.
export function trackBookingConversion(sendTo: string, requestId: string): boolean {
  if (typeof window === 'undefined' || !sendTo || !requestId) return false;
  const key = `joanson-booking-conversion:${sendTo}:${requestId}`;
  if (sent.has(key)) return false;
  try {
    if (window.sessionStorage.getItem(key)) return false;
  } catch {
    // In-memory and Google transaction-ID deduplication still apply.
  }

  try {
    const w = window as GoogleWindow;
    const parameters = { send_to: sendTo, transaction_id: requestId };
    if (typeof w.gtag === 'function') {
      w.gtag('event', 'conversion', parameters);
    } else {
      // Use the existing tag's queue if its initialization is still loading.
      w.dataLayer = w.dataLayer || [];
      const queue: (...args: unknown[]) => void = function () {
        // Google's command queue uses an Arguments object, so preserve that format.
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      queue('event', 'conversion', parameters);
    }
    sent.add(key);
    try { window.sessionStorage.setItem(key, '1'); } catch { /* Storage is optional. */ }
    return true;
  } catch {
    // Analytics must never turn a saved request into a form error.
    return false;
  }
}
