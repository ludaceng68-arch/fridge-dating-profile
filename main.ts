// Your Fridge Writes Your Dating Profile.
// make.fun free mini, $2. The fridge has seen everything; entry.txt is its honest write-up.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROFILE =
  "Emotionally available at 2 AM, keeps three kinds of cheese and one mysterious sauce from 2023, will open up for anyone willing to stand in my light and talk about their feelings.";
const MAX_CHARS = 200;

if (!PROFILE.trim() || PROFILE.length > MAX_CHARS || /[\r\n]/.test(PROFILE)) {
  throw new Error(`profile must be one line of 1-${MAX_CHARS} characters`);
}

const folder = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(folder, { recursive: true });
const target = join(folder, "entry.txt");
writeFileSync(target, PROFILE, "utf8");
const written = readFileSync(target, "utf8");
if (written !== PROFILE || written.endsWith("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`${PROFILE.length}/${MAX_CHARS} chars: ${PROFILE}`);
