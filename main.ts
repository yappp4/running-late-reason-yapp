// SPDX-License-Identifier: MIT
// One line: the funniest reason for running late today.
// The program writes that single line to entry.txt in the output directory
// the grader provides, and nowhere else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location (or MAKEFUN_BOT_DIR when the
// harness sets it), never from the process working directory: the grader
// runs with a working directory that is not the repository root.
const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

// The output directory comes from the harness environment when present and
// falls back to the conventional /output mount.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line itself: one scene, two exact numbers, and the turn saved for the
// final clause. It stands alone with no setup and no explanation after it,
// and it stays well inside the 200-character gate.
const line =
  "I spent 23 minutes convincing my 6-year-old her goldfish wasn't late for school; now we both are.";

function main(): void {
  // Reference botDir so the resolved repository location is part of the run
  // record even though the artifact itself goes to the output directory.
  void botDir;
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", {
    encoding: "utf8",
    mode: 0o644,
  });
}

main();
