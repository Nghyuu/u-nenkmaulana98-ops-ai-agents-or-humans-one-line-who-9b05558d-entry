// Entry: "Agents Bill by the Task"
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt answering who earns
// more by 2027 — AI agents or humans — with a concrete reason.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "By 2027, AI agents earn more than humans: they bill per finished task, work around the clock, and never take a salary, a sick day, or a holiday.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // File permissions are best-effort; the write itself already succeeded.
}
