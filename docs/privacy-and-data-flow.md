# Privacy and data flow

## Short version

PhantomTrace does not operate a backend or save scan history, entered identifiers, or HIBP keys. That does **not** mean no data leaves the browser: live scans send a selected query directly to external providers. Use only identifiers you are authorized to assess.

## Request map

| Input and mode | Direct recipient | Why it is contacted | Notes |
| --- | --- | --- | --- |
| Email + optional HIBP key | Have I Been Pwned | Breach and paste lookup | The direct lookup includes the email in the request URL. The key stays in the page and is sent to HIBP for that request. |
| Username | GitHub and Dev.to | Public profile/presence signals | The app does not attempt broad social-network discovery. |
| Email local-part | GitHub | Convenience public-profile signal | A matching GitHub username is only a heuristic, not identity proof. |
| Domain | Cloudflare DoH and crt.sh | DNS and certificate-transparency observations | DNS is point in time; crt.sh is not live TLS verification. |
| Initial page load | Google Fonts | Optional font loading | Browser cache, extensions, or network policy may change this behavior. |

Each recipient’s terms, privacy policy, rate limit, availability, and data-retention practice applies to its request. PhantomTrace does not control those providers.

## Local state

The current browser page holds the active results, action-checklist state, and optional HIBP key in memory only. Reloading the page clears them. The theme does not currently persist either.

## Safer use

- Use the included demo to evaluate the UI without live lookups.
- Prefer a locally served copy of the static file when testing browser behavior.
- Do not paste a shared, organization-wide API key into an untrusted machine or public deployment.
- Review source before hosting your own fork, especially if you add analytics, a proxy, or new providers.
