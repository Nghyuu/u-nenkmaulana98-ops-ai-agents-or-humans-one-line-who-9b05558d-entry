import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Entry 2, humans side. The premium work is the work where somebody has
// to answer for the outcome: a client can fire a person, sue a person,
// and trust a person with the call. An agent can run the task, but when
// it all goes wrong there is no neck to wring — and that is what the
// client is really paying for.
const line =
  "By 2027, humans earn more than AI agents: you can fire a person, sue a person, trust a person with the call \u2014 an agent has no neck to wring when it all goes wrong.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`line is ${line.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is already written; the permission fix is best effort.
}
