// make.fun entry: Explain Your Job to Grandma in One Line
// Writes the judged artifact — one sentence of at most 25 words
// explaining a modern job to a grandma — to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Plain JavaScript syntax in a .ts file,
// Node standard library only, no dependencies.
const fs = require("node:fs");
const path = require("node:path");

// The line, exactly as the judge will read it (24 words, one
// sentence): an AI-agent developer, translated into chores and
// babysitting — two jobs every grandma already understands. "Helper
// robots" beats "robot assistants" (plainer words, no jargon), and
// "the whole family" beats "everyone": the shopping list landing in
// every relative's inbox is the warm, specific, kitchen-table
// disaster she can picture at once. "Confidently" is the tell every
// AI user recognises — the helper is never unsure, even when wrong.
const line =
  "Grandma, I build helper robots to do computer chores, then " +
  "babysit them so they don't confidently email your shopping " +
  "list to the whole family.";

// The gate accepts UTF-8 text of 1-200 characters, not only white
// space. The judge's brief adds: one sentence, at most 25 words.
// Validate all of it here and fail loudly rather than ever writing
// an entry the judge would mark down or never see.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("entry text must be 1-200 chars, got " + line.length);
}
if (words > 25) {
  throw new Error("entry must be at most 25 words, got " + words);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
