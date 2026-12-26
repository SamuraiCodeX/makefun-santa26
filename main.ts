// Ctrl+Alt+Deer, Press Only When Rudolph Crashes — reviser pass, 26 Dec 2026.
// Builder had Ctrl+Deer; reviser completes the keyboard chord. Ctrl+Alt+Del
// is the combination everyone reaches for when something crashes, so the
// backup reindeer IS the reboot: name, job, and trigger in one breath.
// The name is built from its keys so the chord can never be mistyped.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_BUDGET = 160;

const KEYS = ["Ctrl", "Alt", "Deer"] as const;
const reindeerName = KEYS.join("+");

const introduction = {
  greeting: "Meet",
  owner: "Santa's",
  job: "backup reindeer",
  trigger: "press only when Rudolph crashes",
};

function render(name: string, parts: typeof introduction): string {
  return `${parts.greeting} ${name}, ${parts.owner} ${parts.job}: ${parts.trigger}.`;
}

function checkJoke(text: string): void {
  // The joke only works if the chord, the owner, and the crash trigger all
  // survive rendering, so each beat is pinned down before anything is written.
  const requiredBeats = [
    "Meet Ctrl+Alt+Deer,",
    "Santa's backup reindeer:",
    "press only when Rudolph crashes.",
  ] as const;
  for (const beat of requiredBeats) {
    if (!text.includes(beat))
      throw new Error(`entry is missing its beat: ${beat}`);
  }
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > CHAR_BUDGET)
    throw new Error(`entry is ${text.length} chars, gate is ${CHAR_BUDGET}`);
  // One clean line: no padding, tabs, line breaks, or doubled spaces, and
  // printable ASCII only so the entry renders identically everywhere.
  if (text.trim() !== text || /[\t\r\n]| {2}/.test(text))
    throw new Error("entry must be one clean, unpadded line");
  if (!/^[\x20-\x7e]+$/.test(text))
    throw new Error("entry must be printable ASCII");
  // Exactly one sentence-ending period, at the very end: a stray period
  // earlier would split the setup from the punchline.
  if (!text.endsWith(".") || text.indexOf(".") !== text.length - 1)
    throw new Error("entry must be a single sentence ending in a period");
}

const line = render(reindeerName, introduction);
checkJoke(line);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), line, "utf8");
