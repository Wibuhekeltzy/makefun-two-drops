// Two Drops Left: one polite note, three countable details.
// Exactly two drops become a "tasting flight", the whole office
// becomes the queue, and the 9 a.m. meeting becomes the venue:
// impeccably grateful wording, unmistakable sting.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 180;
const drops = 2;
const meeting = "9 a.m.";
const line =
  `Thank you to whoever left exactly ${drops === 2 ? "two" : drops} drops: ` +
  `I have framed them as a tasting flight, and the rest of us will now ` +
  `hold the ${meeting} meeting by licking the pot in turns.`;

if (line.length > LIMIT) throw new Error(`line is ${line.length} > ${LIMIT}`);
if (!line.includes("two drops")) throw new Error("the two drops must be named");
if (!line.startsWith("Thank you")) throw new Error("politeness first, sting second");
// Revision 2: keep the tasting-flight image and the meeting time;
// together they are the two countable hooks the note hangs on.
if (!line.includes("tasting flight") || !line.includes(meeting)) {
  throw new Error("both countable hooks must survive");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars`);
console.log(line);
