# Runbook: domain and TLS renewal

## Domain

- Domain: `donghank.website` (site served at `www.donghank.website`).
- Registrar: TODO(donghan): registrar and account.
- Renewal date: TODO(donghan): expiry date. Turn on auto-renew at the registrar and keep a payment method that will still be valid on that date.

## DNS

- Records live at: TODO(donghan): where DNS is managed (the registrar or Vercel DNS).
- Vercel → project → **Settings → Domains** lists the exact records it expects (an `A` record for the apex and a `CNAME` for `www`). If a domain there shows "Invalid Configuration", make the DNS records match what that page says.

## TLS

- Certificates are issued and renewed automatically by Vercel (Let's Encrypt). There is nothing to renew by hand.
- If HTTPS fails: confirm the DNS records above point at Vercel. Automatic renewal fails when they do not, for example after moving DNS providers.
- To see the current expiry date: `echo | openssl s_client -connect www.donghank.website:443 -servername www.donghank.website 2>/dev/null | openssl x509 -noout -enddate`
