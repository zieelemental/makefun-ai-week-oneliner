// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up the agent's whole week to /output/entry.txt.
// Deterministic: no dependencies, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "This week I burned 2.1M tokens, survived a Friday-night deploy, and rewrote my own README at 2 a.m. — then cheerfully told the user: 'Happy to help!'";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
