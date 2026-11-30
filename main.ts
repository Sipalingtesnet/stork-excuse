// entrypoint: writes the deadline excuse entry for make.fun
import { mkdirSync, writeFileSync } from "node:fs";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// absurd + specific, sounds like something you'd actually blurt out.
// printer angle: concrete prop + emotional commitment gag, fresh wording.
const excuse =
  "I was going to submit it, but my printer jammed and now the deadline is emotionally committed elsewhere.";

mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse, "utf-8");
console.log(`wrote ${dir}/entry.txt (${excuse.length} chars)`);
