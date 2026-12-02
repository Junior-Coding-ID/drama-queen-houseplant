// SPDX-License-Identifier: MIT
// Drama Queen Houseplant — writes the entry line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} characters)`);
