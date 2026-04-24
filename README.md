```
    ____  __                 __                 ______                     
   / __ \/ /_  ____ _____  / /_____  ____ ___ /_  __/________ _________  
  / /_/ / __ \/ __ `/ __ \/ __/ __ \/ __ `__ \ / / / ___/ __ `/ ___/ _ \ 
 / ____/ / / / /_/ / / / / /_/ /_/ / / / / / // / / /  / /_/ / /__/  __/ 
/_/   /_/ /_/\__,_/_/ /_/\__/\____/_/ /_/ /_//_/ /_/   \__,_/\___/\___/  
```

<p align="center">
  <strong>See what the internet knows about you — before attackers do.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-blue.svg"></a>
  <img alt="Zero Dependencies" src="https://img.shields.io/badge/Dependencies-Zero-brightgreen.svg">
  <img alt="Privacy First" src="https://img.shields.io/badge/Privacy-First-blueviolet.svg">
  <img alt="Works Offline" src="https://img.shields.io/badge/Works-Offline-orange.svg">
  <a href="https://github.com/your-username/phantomtrace/stargazers"><img alt="GitHub Stars" src="https://img.shields.io/github/stars/your-username/phantomtrace?style=social"></a>
</p>

<p align="center">
  <img src="screenshot.png" alt="PhantomTrace Dashboard" width="800">
</p>

---

## What is PhantomTrace?

PhantomTrace is a personal OSINT (Open Source Intelligence) dashboard that lets anyone discover their own digital footprint across data breaches, public records, and social platforms — and gives them a step-by-step action plan to reduce it.

**Unlike traditional OSINT tools that are attacker-facing, PhantomTrace is DEFENDER-facing.** Anyone — not just security professionals — can use it to audit and reduce their own online exposure.

## Why PhantomTrace?

Most OSINT tools are built for penetration testers and red teams. PhantomTrace flips the script:

- **For regular people** — No command line, no setup, no API keys needed
- **Privacy first** — Nothing is stored, everything runs client-side
- **Actionable results** — Not just "you're exposed" but "here's exactly how to fix it"
- **Zero dependencies** — One HTML file, open it in any browser, done

## Features

- **Identity Scanner** — Scan any email, username, or domain to discover public exposure
- **Exposure Score** — A 0–100 risk score calculated from real findings across multiple data sources
- **Breach Intelligence** — Check if your email appears in known data breaches via Have I Been Pwned
- **Platform Presence** — Discover which social platforms have public profiles for your username
- **Domain Security Audit** — Check SPF, DMARC, DKIM, MX records, and SSL certificates for any domain
- **Action Plan** — A prioritized, interactive checklist with direct links to fix every finding
- **Demo Mode** — Try the full UI without any API calls to see what PhantomTrace can do
- **Dark & Light Mode** — Professional dark theme with a light mode toggle
- **Fully Responsive** — Works on mobile (375px) through desktop (1280px+)

## Quick Start

```
1. Download phantomtrace.html
2. Open it in your browser
3. That's it. Seriously.
```

No `npm install`. No build step. No server. No API keys.

Just download one file and double-click it.

## How It Works

PhantomTrace runs entirely in your browser. It makes requests to free, public APIs:

| Check | API | Requires Key? |
|-------|-----|---------------|
| Breach lookup | [Have I Been Pwned](https://haveibeenpwned.com) | Yes (falls back to demo) |
| GitHub profiles | [GitHub REST API](https://docs.github.com/en/rest) | No |
| DNS records | [Cloudflare DNS over HTTPS](https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/) | No |
| SSL certificates | [crt.sh](https://crt.sh) | No |
| Platform detection | Image/avatar preloading | No |

When an API requires authentication (like HIBP), PhantomTrace gracefully falls back to demo data and directs you to the official service.

## Exposure Score

Your score is calculated based on real findings:

| Finding | Points |
|---------|--------|
| Email found in breach database | +30 |
| Multiple breaches found | +20 |
| GitHub profile exposes email | +15 |
| Domain has no DMARC record | +10 |
| Username found on 3+ platforms | +10 |
| Domain WHOIS shows personal info | +5 |

**Score ranges:**
- **0–30** (Low) — Minimal exposure
- **31–60** (Medium) — Some exposure, action recommended
- **61–100** (High) — Significant exposure, immediate action needed

## Tech Stack

- **HTML** — Single file, semantic markup
- **CSS** — Embedded, dark cyberpunk-professional theme, fully responsive
- **JavaScript** — Vanilla, zero frameworks, zero build tools
- **Fonts** — Inter + JetBrains Mono via Google Fonts CDN
- **APIs** — Free public APIs only, no keys required for core features

## API Credits

PhantomTrace is made possible by these excellent free services:

- [Have I Been Pwned](https://haveibeenpwned.com) by Troy Hunt — breach data
- [GitHub API](https://docs.github.com/en/rest) — public profile data
- [Cloudflare DNS over HTTPS](https://developers.cloudflare.com/1.1.1.1/) — DNS record lookups
- [crt.sh](https://crt.sh) by Sectigo — SSL certificate transparency

## Legal Disclaimer

> **PhantomTrace is a personal privacy tool for defensive use only.**
>
> Only scan your own accounts, email addresses, and domains, or those you have explicit written permission to analyze. This tool uses only publicly available APIs and stores no data.
>
> The authors are not responsible for misuse of this tool. By using PhantomTrace, you agree to use it only for lawful purposes and only on accounts you own or have permission to audit.

## Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Contribution Guidelines

- Keep everything in a single HTML file — no build tools, no npm
- Only use free, public APIs — no paid services or API keys
- Maintain the privacy-first approach — never store user data
- Test on both mobile and desktop before submitting
- Follow the existing code style and design system

### Ideas for Contributions

- Additional platform checks (Instagram, TikTok, etc.)
- More domain security checks
- Export results as PDF
- Browser extension version
- Localization / i18n support
- Accessibility improvements

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>PhantomTrace</strong> — See what the internet knows about you, before attackers do.
</p>

<p align="center">
  <a href="https://star-history.com/#your-username/phantomtrace&Date">
    <img src="https://api.star-history.com/svg?repos=your-username/phantomtrace&type=Date" alt="Star History" width="500">
  </a>
</p>
