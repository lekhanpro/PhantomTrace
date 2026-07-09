# Development

PhantomTrace is deliberately a dependency-free static app. A local HTTP server is recommended because browsers apply different network rules to files opened directly from disk.

## Run locally

```bash
npm run dev
```

The script uses `npx --yes serve .`. If you prefer not to use Node, run one of these from the repository root:

```bash
python -m http.server 8080
# or, in PowerShell when Python is installed as py:
py -m http.server 8080
```

Open `http://localhost:3000` for `npm run dev`, or `http://localhost:8080` for Python.

## Checks

```bash
npm run check
```

This lightweight check verifies the static source parses as JavaScript and that important trust safeguards remain in place. It is not a substitute for browser testing.

## Manual smoke test

- Start the local server and use **Try Demo**.
- Confirm the demo renders breach cards, findings, and action-plan progress.
- Submit an empty, malformed, and unauthorized scan; each should give clear feedback.
- Run an email scan without an HIBP key; it must say the breach lookup is unavailable, never clear.
- Open each desktop section, including Action Plan, then repeat at roughly 375 px wide.
- Toggle theme, open About, and close it with Escape.

## Design constraints

Keep the application static and easy to inspect. Do not add hidden tracking, a PhantomTrace backend, durable scan storage, or hard-coded credentials. Document any new outbound request in `README.md` and `docs/privacy-and-data-flow.md`.
