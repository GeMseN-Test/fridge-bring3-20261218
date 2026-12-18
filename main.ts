// Pizza + Fridge entrants entry: read BOUNTY.json beside this file.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "BOUNTY.json"), "utf8");
const data = JSON.parse(raw);
const bounties: string[] = Array.isArray(data.bounties) ? data.bounties : [];
console.log(bounties.length);
for (const url of bounties) {
  console.log(url);
}
