// One line spoken by the fridge light at 3 a.m., written to entry.txt.
// The excuse is "just evening out" a wife's tiramisu; the toddler blamed
// at breakfast cannot reach the handle, but the eater reached twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I watched you 'just evening out' your wife's tiramisu at 3 a.m.; at breakfast the toddler gets blamed — he can't reach my handle, but you reached twice.";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

// Self-check against the gate (1-160 characters, non-blank, single line)
// and the brief (fridge-light voice, concrete leftover, quoted excuse,
// someone blamed at breakfast, and a turn in the final clause).
if (line.length < 1 || line.length > 160 || !line.trim()) {
  throw new Error(`line must be 1-160 non-blank characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
for (const required of [
  "I watched you",
  "just evening out",
  "wife's tiramisu",
  "3 a.m.",
  "at breakfast the toddler gets blamed",
  "can't reach my handle, but you reached twice",
]) {
  if (!line.includes(required)) {
    throw new Error(`line is missing required beat: ${required}`);
  }
}

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
