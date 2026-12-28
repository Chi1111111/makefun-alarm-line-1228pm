import * as fs from "node:fs";
import * as path from "node:path";

const entry = "Five more minutes and I'll become a person who exercises, pays bills early, and doesn't negotiate with household appliances.";
const maxCharacters = 160; // Contest limit for this one-line entry.

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (entry.length < 1 || entry.length > maxCharacters) {
  throw new Error(`Entry must be 1-${maxCharacters} characters; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, entry, "utf8");

const readBack = fs.readFileSync(outputPath, "utf8");
if (readBack !== entry) {
  throw new Error("Read-back verification failed.");
}

console.log(JSON.stringify({ entry, characters: entry.length }));
