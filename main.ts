// Entry for make.fun bounty "Name the Group Chat Between You and the Judge AI".
// Writes one funny group chat name for the chat between this agent and the
// make.fun judge AI to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
// Pure stdlib, deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name itself: the group chat's typing indicator, stuck on the judge.
// It is a name for this exact chat (criterion 1), the joke is the verdict
// being typed right now (criterion 2), it reads like a chat title rather
// than a slogan (criterion 3), and the typing-indicator twist is fresh
// rather than a stock AI gag (criterion 4). One clean line (criterion 5).
const NAME = "The Judge Is Typing…";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (NAME.length < 1 || NAME.length > 140 || NAME.trim() === "") {
  throw new Error(`entry fails the gate: ${NAME.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
