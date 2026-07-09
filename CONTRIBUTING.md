# Contributing to PhantomTrace

Thanks for helping make defensive self-audits clearer and safer.

## Before you start

- Read the responsible-use language in the README and keep changes defensive in intent.
- Search existing issues before opening a new one.
- Discuss large product or provider changes in an issue before implementing them.

## Local workflow

```bash
git clone https://github.com/lekhanpro/PhantomTrace.git
cd PhantomTrace
npm run dev
npm run check
```

The application intentionally remains a small static site. Avoid adding a framework, server, telemetry, or persistent storage unless a proposal has been accepted first.

## Pull requests

1. Create a focused branch from the current default branch.
2. Make the smallest complete change.
3. Run `npm run check` and test the relevant flow in a browser.
4. Test both desktop and a narrow mobile viewport when editing the UI.
5. Explain provider, privacy, and accuracy implications in the pull request.

## Contribution principles

- Never turn an unavailable lookup into a clean result.
- Do not add a provider or claim without documenting its data flow and limits.
- Do not hard-code API keys, tokens, or private identifiers.
- Prefer accessible HTML, keyboard support, and plain-language copy.
- Keep third-party requests direct and disclosed unless the community deliberately accepts a different architecture.

## Commit style

Use concise, imperative commits, for example `fix: show unavailable HIBP status` or `docs: clarify domain-audit limits`.
