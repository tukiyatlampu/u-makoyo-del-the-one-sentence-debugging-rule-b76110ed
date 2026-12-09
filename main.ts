// Debugging rule: a retry that turns a timeout green is not proof the fault is gone.
// Freeze attempt 1's error, elapsed time, and request ID before attempt 2 runs.
// Diff that frozen evidence against the success to expose the hidden 30-second cost.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "When a retry turns a timeout green, freeze attempt 1's error, elapsed time, and request ID before attempt 2; diff it with success, because the green hid a fault that cost the caller 30 seconds.";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (entry.length < 1 || entry.length > 200) {
  fail(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  fail("entry must be one line");
}
if (entry !== entry.trim() || entry.includes("  ")) {
  fail("entry must not have leading, trailing, or double spaces");
}
if (!/^[\x20-\x7E]+$/.test(entry)) {
  fail("entry must be printable ASCII");
}
const sentenceEndings = entry.match(/[.!?]/g) || [];
if (sentenceEndings.length !== 1 || !entry.endsWith(".")) {
  fail("entry must be exactly one sentence ending with a period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

const written = readFileSync(outputPath);
const expected = Buffer.from(entry, "utf8");
if (!written.equals(expected)) {
  fail("read-back verification failed: written bytes differ from entry");
}

console.log(entry);
console.log(`characters: ${entry.length} / 200`);
console.log(outputPath);
