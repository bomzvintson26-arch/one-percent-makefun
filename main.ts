// One Percent, One Last Line — a phone at 1% says its last line.
// Writes the phone's farewell to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Tell my charger I loved it, tell the group chat I'm not ignoring them, and if I wake up at 100%, act surprised: I was never really gone.";
if (line.length > 159) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
