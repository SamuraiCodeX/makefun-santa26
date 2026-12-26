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
  if (!text.includes("Ctrl+Alt+Deer"))
    throw new Error("the chord must spell Ctrl+Alt+Deer");
  if (!/Rudolph crashes\.$/.test(text))
    throw new Error("punchline must land on Rudolph crashing");
  if (text.length > CHAR_BUDGET)
    throw new Error(`entry is ${text.length} chars, gate is ${CHAR_BUDGET}`);
  if (text.trim() !== text || /[\r\n]| {2}/.test(text))
    throw new Error("entry must be one clean, unpadded line");
  if (text.length === 0) throw new Error("entry is empty");
}

const line = render(reindeerName, introduction);
checkJoke(line);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), line, "utf8");
