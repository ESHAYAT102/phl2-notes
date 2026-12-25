// Fail the build when a route in the migration manifest has no page source.
import { existsSync, readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync("migration-manifest.json", "utf8"));
const missing = manifest.filter(({ file }) => !existsSync(file));

if (missing.length > 0) {
  console.error("These manifest routes have no page:");
  for (const { route, file } of missing) console.error(`  ${route} (${file})`);
  process.exit(1);
}
