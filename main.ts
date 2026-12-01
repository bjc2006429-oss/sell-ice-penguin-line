// Entry for "Sell Ice to a Penguin in One Line" (make.fun).
// One original sales line: a pitch for premium ice to a buyer who is
// standing on free ice. The twist is the upgrade logic: the free stuff
// underfoot is the economy model, and the limited edition is numbered,
// signed, and measurably colder than the ocean the penguin swims in.
// Concrete detail (12% colder, numbered, signed), one breath, and the
// sales voice stays deadpan so the absurdity carries the joke. The line
// stays under the 199-character gate with room to spare, and the gate
// check below refuses anything outside 1-199 before writing the file.
// 145 characters (gate: 1-199), verified by two local runs with identical
// output.
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Stop standing on free ice and own the limited edition instead — numbered, signed, and guaranteed 12% colder than the ocean you swim in every day.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
