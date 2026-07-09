import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(resolve(root, 'phantomtrace.html'), 'utf8');
const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
const failures = [];

function expect(condition, message) {
  if (!condition) failures.push(message);
}

function extractScript(source) {
  const match = source.match(/<script>([\s\S]*?)<\/script>/);
  return match?.[1] ?? '';
}

try {
  new Function(extractScript(html));
} catch (error) {
  failures.push(`Inline JavaScript does not parse: ${error.message}`);
}

expect(existsSync(resolve(root, 'LICENSE')), 'LICENSE is missing.');
expect(!readme.includes('your-username/phantomtrace'), 'README still contains a placeholder repository URL.');
expect(!readme.includes('Works Offline'), 'README must not claim the live lookups work offline.');
expect(html.includes("status: 'unavailable'"), 'Unavailable HIBP lookups must have an explicit result state.');
expect(html.includes('scanConsent'), 'Scanner authorization acknowledgement is missing.');
expect(html.includes('data-section="actionplan"'), 'Mobile Action Plan navigation is missing.');
expect(!html.includes("'hibp-api-key': ''"), 'An empty HIBP API-key header can produce false negatives.');

if (failures.length) {
  console.error('Static checks failed:');
  failures.forEach(failure => console.error(`- ${failure}`));
  process.exit(1);
}

console.log('Static checks passed.');
