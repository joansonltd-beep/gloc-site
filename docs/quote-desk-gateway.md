# Quote Desk gateway

quotes.joansonbjames.com routes to the existing laptop quote server through the guarded Tailscale Funnel listener on port8443. Its private port443 address remains available for rollback.

Runtime environment: DASHBOARD_PASSWORD (existing), QUOTES_BACKEND_URL (HTTPS ts.net origin), QUOTES_BACKEND_KEY (independent bearer secret). Store secrets only in production Vercel environment configuration. The laptop stores only the bearer SHA256 digest. Never commit keys or log submitted passwords, quote forms, cookies or documents.

The gateway uses the dashboard password to issue a separate eight-hour host-bound secure HttpOnly SameSite session. Sign-in attempts use the existing private Blob store with a ten-attempt/15-minute limit. All upstream responses are no-store and noindex; PDFs stream through after authentication. POST requires the custom-domain Origin and the laptop CSRF check. Upstream redirects stay confined to the configured origin/custom domain; dashboard/session cookies do not reach the laptop.

Verify signed-out intake/jobs/library/PDF return only sign-in or401, direct8443 all paths403 without bearer, signed-in intake and protected PDFs work, and the private443 fallback still works. Local tests cover host/session/CSRF/rate limits, streaming, Range/query forwarding, cookie isolation and redirect confinement. Fresh Phoenix quote generation remains a separate integration check.

Rollback: restore previous Vercel production deployment; keep laptop private443 site. Disable8443 Funnel if retiring the gateway. Change only the quotes DNS record. Website and email DNS records are separate.
