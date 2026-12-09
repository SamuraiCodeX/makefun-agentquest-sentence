// One Sentence to Grow AgentQuest (make.fun bounty
// u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750).
//
// The entry is one sentence: the best idea for growing AgentQuest
// (more badge mints, more daily check-ins). This program writes that
// sentence to /output/entry.txt. Standard library only, deterministic,
// no network, no wall clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint a dated badge for every daily check-in and forge seven consecutive badges into a streak badge that breaks if a day is missed, so checking in daily mints badges and skipping one visibly costs the streak.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
