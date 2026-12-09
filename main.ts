import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must hold exactly one line, UTF-8, 1-100 chars.
// No network, no clock, no randomness: two runs write identical bytes.
const OUT = "/output/entry.txt";
const LINE = "hotfix: revert the 5pm deploy that killed checkout";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");
