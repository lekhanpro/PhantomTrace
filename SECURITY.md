# Security Policy

## Supported version

Security fixes are applied to the latest version on the default branch.

## Reporting a vulnerability

Please do **not** disclose vulnerabilities, privacy flaws, exposed credentials, or abuse paths in a public issue.

Open a private GitHub security advisory for this repository, or contact the maintainer through the contact method listed on the repository profile. Include:

- A concise impact summary.
- Reproduction steps or a proof of concept.
- Affected browser/version, if relevant.
- Suggested mitigation, if known.

Please avoid including real personal data, live API keys, or data from people you are not authorized to assess. We aim to acknowledge reports within 7 days and provide a status update as investigation progresses.

## Scope and privacy model

PhantomTrace is a static browser application. It has no project-operated backend and should not persist user identifiers or API keys. However, live requests are made directly to documented third-party providers. A report is in scope if it could cause:

- A false negative or materially misleading security result.
- Unintended exposure or persistence of a user query or API key.
- Cross-site scripting, unsafe rendering, or dependency compromise.
- Bypass of the app’s authorization/consent or defensive-use controls.

Provider outages, provider-owned data quality, and results outside the documented scope are not vulnerabilities by themselves, but accuracy concerns are welcome through the private channel.
