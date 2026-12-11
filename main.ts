import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "INSPIRED-BY, NOT DIOR'S FORMULA — 30g, 15% EDP. CONCENTRATE 4.50g: ambroxan 1.60g (dry woody backbone), bergamot FCF 1.25g (fresh top), lavender oil 0.75g, vanilla absolute 0.50g, Sichuan pepper oil 0.30g, star anise oil 0.10g; perfumer's ethanol 95% 25.50g. MIX: weigh ambroxan+vanilla into amber glass, add half the ethanol, warm-water bath 30-35C and shake till fully dissolved (up to 24h); add lavender, pepper, anise, rest 24h; add bergamot last, top up to 30.00g. MACERATE sealed, dark and cool 3-4 weeks, shake daily week 1; chill 48h, paper-filter, rest 3 days. DILUTION: 15% EDP as above; 10% EDT = 3.00g concentrate + 27.00g ethanol. SAFETY: patch-test inner elbow 24h, stop if burning/rash; FCF bergamot only (regular bergamot is phototoxic); ethanol is flammable — ventilate, no flame/sparks, gloves, keep from eyes/children; store sealed amber, cool, dark, dated. TEST blotter 0/30min/4h: spark first, dry ambroxan last; pepper bites? next batch 0.20g pepper, +0.10g lavender.";

const must = ["ambroxan 1.60g", "bergamot FCF 1.25g", "Sichuan pepper", "star anise", "MACERATE", "15% EDP", "patch-test", "flammable", "ventilate", "store sealed amber"];

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 1000) return false;
  if (t.trim().length === 0) return false;
  return must.every((k) => t.includes(k));
}

if (!gate(entry)) throw new Error("entry fails gate");
if (gate("")) throw new Error("self-test: empty should fail");
if (gate("x".repeat(1001))) throw new Error("self-test: overlong should fail");
if (gate("ambroxan and bergamot only, no safety")) throw new Error("self-test: incomplete should fail");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");
const back = readFileSync(file, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
if (!gate(back)) throw new Error("written entry fails gate");

console.log(entry);
console.log(`chars: ${[...entry].length}`);
