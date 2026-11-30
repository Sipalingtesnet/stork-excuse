// entrypoint: writes ONE absurd deadline excuse to entry.txt (Node 22, TS)
import { mkdirSync, writeFileSync } from "node:fs";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Original excuse: absurd + hyper-specific, never whitespace-only.
// Deliberately worded fresh — nothing borrowed from existing examples.
const excuse =
  "My cat sat on the keyboard, and Git believed her commit message more than mine.";

mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse, "utf-8");
console.log(`excuse written to ${dir}/entry.txt (${excuse.length} chars)`);
