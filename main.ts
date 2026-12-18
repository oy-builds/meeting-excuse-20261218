// One excuse, delivered deadpan, for the meeting that got away.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final cut: same concrete scene, but the last clause is the laugh —
// full employee commitment to a company that never hired him.
const excuse =
  "Sorry, I joined the wrong Zoom and spent twenty minutes nodding at a stranger's review like I worked there.";

function words(text: string): number {
  return text.trim().split(/\s+/).length;
}

if (!excuse.trim() || excuse.includes("\n")) throw new Error("one line only");
if (excuse.length > 150) throw new Error("over the 150-character gate");
if (words(excuse) > 20) throw new Error("over the 20-word limit");

let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = join(process.cwd(), "output");
  mkdirSync(dir, { recursive: true });
}
writeFileSync(join(dir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
