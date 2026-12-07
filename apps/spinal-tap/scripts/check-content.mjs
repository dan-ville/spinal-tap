// Fails the build if an atlas preset or <Structure> id is unknown, or a <Check> id is missing or repeated.
// Citations are checked by the evidence base: npx freeweights-evidence check (from the repository root).
import { readFileSync, globSync } from "node:fs";

const errors = [];

// Atlas preset ids must exist in atlas.json's concepts (ids are never written from memory).
const atlasIds = new Set(JSON.parse(readFileSync("atlas/public/models/atlas.json", "utf8")).concepts.map((c) => c.id));
for (const m of readFileSync("atlas/app/anatomy.ts", "utf8").match(/export const LUMBAR_PRESET[\s\S]*?\];/)?.[0].matchAll(/'(FMA\d+)'/g) ?? [])
  if (!atlasIds.has(m[1])) errors.push(`LUMBAR_PRESET: unknown atlas concept id: ${m[1]}`);

// <Structure id=...> in articles must cite a concept from the generated atlas index.
const structureIds = new Set(JSON.parse(readFileSync("src/data/atlas-concepts.json", "utf8")).map((c) => c.id));
for (const file of globSync("src/content/articles/**/*.mdx"))
  for (const m of readFileSync(file, "utf8").matchAll(/<Structure\s+[^>]*?id="([^"]+)"/g))
    if (!structureIds.has(m[1])) errors.push(`${file}: unknown atlas concept id: ${m[1]}`);

// Every <Check> needs a stable, site-unique id: it keys the reader's localStorage grade record.
const checkIds = new Map();
for (const file of globSync("src/content/articles/**/*.mdx"))
  for (const m of readFileSync(file, "utf8").matchAll(/<Check\b([^>]*)>/g)) {
    const id = m[1].match(/\bid="([^"]+)"/)?.[1];
    if (!id) errors.push(`${file}: <Check> without id`);
    else if (checkIds.has(id)) errors.push(`${file}: duplicate Check id "${id}" (also in ${checkIds.get(id)})`);
    else checkIds.set(id, file);
  }

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("check-content: atlas ids and Check ids ok");
