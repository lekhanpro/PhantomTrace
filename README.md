# PhantomTrace

> **A browser-based self-audit dashboard that turns selected public signals into clear, defensive next steps.**

PhantomTrace helps privacy-conscious people, indie developers, and security learners inspect an email address, username, or domain they own (or are authorized to assess). It combines selected public profile signals, domain email-authentication records, and an optional breach lookup into one understandable, remediation-focused view.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![No build dependencies](https://img.shields.io/badge/build%20dependencies-none-10b981)](#quick-start)
[![Defensive use](https://img.shields.io/badge/use-defensive%20self--audit-4f46e5)](#responsible-use)
[![GitHub stars](https://img.shields.io/github/stars/lekhanpro/PhantomTrace?style=social)](https://github.com/lekhanpro/PhantomTrace/stargazers)

![PhantomTrace dashboard](docs/assets/phantomtrace-dashboard.png)

> 🎬 **Demo video placeholder:** record a 20–30 second GIF showing `Try Demo` → the exposure summary → a domain audit → checking off an action. See [the recording brief](docs/demo-recording.md).

## Why this exists

Most footprint tools are either command-line heavy or show raw data without helping people act on it. PhantomTrace is deliberately small and approachable: it explains the signal, shows its limits, and points to the next defensive step.

It is for people checking their own exposure, developers reviewing a side-project domain, and contributors learning how browser-only security utilities work. It is **not** a complete OSINT platform, an automated social-network scanner, or a security guarantee.

## What it can do today

- Scan a GitHub-compatible username for its public GitHub profile and Dev.to presence.
- Inspect an email address’s local-part against GitHub’s public profile API as a convenience signal.
- Inspect SPF, DMARC, MX, three common DKIM selector names, and certificate-transparency records for a domain.
- Use an **optional, user-supplied HIBP API key** for breach and paste lookups. The key is used only in the current page session and is never saved by PhantomTrace.
- Turn displayed findings into a session-only, prioritized remediation checklist.
- Run a safe built-in demo without making lookup requests.
- Work as a dependency-free static site with dark/light themes and mobile navigation.

## Quick start

Clone and serve locally in one command:

```bash
git clone https://github.com/lekhanpro/PhantomTrace.git && cd PhantomTrace && npm run dev
```

Then open the URL printed by the server. The app is also a single static file, so you can open `phantomtrace.html` directly for a UI-only demo; serving it locally is recommended for browser API behavior.

No install step or runtime dependency is committed to this repository. `npm run dev` uses `npx` to start a temporary static server.

## Use it safely

1. Open the scanner and choose **Email**, **Username**, or **Domain**.
2. Enter information you own or have explicit permission to assess.
3. Read and accept the request disclosure, then choose **Run scan**.
4. For email breach results, expand the optional HIBP setting and provide your own API key for that scan.
5. Treat the exposure score as an educational heuristic; follow the individual findings and action plan instead of relying on a single number.

Try **Try Demo** first if you only want to explore the interface.

### Practical workflows

| Goal | Start with | What to look for |
| --- | --- | --- |
| Review a side-project’s mail posture | Domain | SPF, DMARC policy, MX, and common DKIM signals |
| Check a public developer profile | Username | GitHub profile fields and Dev.to presence |
| Triage a known email exposure | Email + your HIBP key | Breach metadata, pastes, and the action plan |
| Demo the project safely | Try Demo | Sample findings only—no real lookup |

## How data flows

PhantomTrace has no backend and does not persist scan history, input values, or API keys. When you run a live check, your browser contacts third-party providers directly:

| Feature | Provider | Important limitation |
| --- | --- | --- |
| Email breach and paste lookup | [Have I Been Pwned](https://haveibeenpwned.com/API/v3) | Requires your HIBP API key; the email is sent to HIBP for a direct lookup. An unavailable lookup is never shown as clear. |
| Public developer profile | [GitHub REST API](https://docs.github.com/en/rest/users/users#get-a-user) | Public profile data only; rate limits and provider availability apply. |
| Dev.to presence | [Dev.to API](https://developers.forem.com/api/) | One selected platform signal, not broad social discovery. |
| DNS records | [Cloudflare DNS over HTTPS](https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/) | DNS responses are point-in-time observations. Only three common DKIM selector names are probed. |
| Certificate records | [crt.sh](https://crt.sh/) | Certificate-transparency history, not live TLS validation. |

Third-party providers may log or process requests under their own policies. Google Fonts are also requested from Google unless your browser has them cached. Read the fuller [privacy and data-flow note](docs/privacy-and-data-flow.md) before using a real identifier.

## Known limits

- A missing common DKIM selector does **not** prove that a domain lacks DKIM.
- Certificate-transparency records do **not** verify a live certificate or web-server configuration.
- HIBP lookup availability, CORS behavior, API key entitlement, and provider rate limits can affect results.
- “No breaches found” is displayed only after a configured HIBP lookup returns its not-found response; it does not prove an email has never been exposed.
- The app does not replace a penetration test, DNS provider audit, or professional security review.

## Project structure

```text
phantomtrace.html             The complete static application
docs/                         Privacy, development, and demo guidance
docs/assets/                  README screenshots and visual assets
scripts/check.mjs             Lightweight static project checks
.github/                      Issue and pull-request templates
```

## Development

```bash
npm run dev     # serve the static app
npm run check   # validate important repository invariants
```

Alternative servers and manual browser checks are in [docs/development.md](docs/development.md). There is no build pipeline by design.

## Roadmap

Planned, not currently implemented:

- More transparent per-provider status and provenance in every result.
- Local-only export of a remediation checklist.
- Accessibility and localization improvements.
- Better domain analysis with clearly scoped DNS checks.
- Optional automated browser smoke tests in CI.

## Contributing

Contributions that improve clarity, safety, accessibility, or defensive usefulness are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), run `npm run check`, test the demo on desktop and mobile, and open a focused pull request.

Please report security or privacy concerns privately as described in [SECURITY.md](SECURITY.md), rather than creating a public issue.

## FAQ

### Does PhantomTrace store my scan?

No. There is no PhantomTrace backend or scan history. Live queries still leave your browser for the providers shown above.

### Do I need an API key?

Only for HIBP breach and paste lookups. Username and domain signals do not require a PhantomTrace account or key.

### Why does a scan say a provider is unavailable?

The app prefers an explicit unknown result over a false clean result. Check your connection, provider limits, API key, and the provider’s status, then retry.

### Can I scan someone else?

Only with explicit authorization. PhantomTrace is for defensive self-audit and authorized assessment.

## Responsible use

Use only on accounts, identifiers, and domains you own or have written permission to assess. Do not use this project to target, profile, or harass others. See the [Code of Conduct](CODE_OF_CONDUCT.md) and [Security Policy](SECURITY.md).

## License

Released under the [MIT License](LICENSE).

---

If PhantomTrace helps you understand or reduce your own public exposure, please [star the project](https://github.com/lekhanpro/PhantomTrace/stargazers), share a thoughtful issue, or contribute an improvement. It helps keep the project useful and honest.
