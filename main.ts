import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const raw = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const entry = raw.trimEnd();

function fail(msg) {
  throw new Error("entry validation failed: " + msg);
}

if (entry.includes("\n")) fail("entry must be a single line");
if (entry.includes("\r")) fail("entry must not contain carriage returns");
if (entry.length !== 117) fail("entry length " + entry.length + " is not 117 characters");
if (/[^\x00-\x7F]/.test(entry)) fail("entry must be ASCII only");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) fail("written output differs from source");

console.log("entry ok: " + entry.length + " characters written to " + outPath);
