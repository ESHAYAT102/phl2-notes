// Compile MDX files with the same plugin preset fumadocs uses; report errors.
import { compile } from "@mdx-js/mdx";
import { readFileSync } from "node:fs";
import * as plugins from "fumadocs-core/mdx-plugins";

const remarkPlugins = [
  plugins.remarkGfm,
  [plugins.remarkHeading, { generateToc: false }],
  plugins.remarkImage,
  "remarkCodeTab" in plugins && plugins.remarkCodeTab,
  "remarkNpm" in plugins && plugins.remarkNpm,
  "remarkStructure" in plugins
    ? [plugins.remarkStructure, { exportAs: "structuredData" }]
    : false,
].filter(Boolean);

const rehypePlugins = [
  "rehypeCode" in plugins ? [plugins.rehypeCode, undefined] : false,
  "rehypeToc" in plugins ? plugins.rehypeToc : false,
].filter(Boolean);

let failed = 0;
for (const file of process.argv.slice(2)) {
  try {
    await compile(readFileSync(file, "utf8"), {
      jsx: true,
      format: "mdx",
      remarkPlugins,
      rehypePlugins,
    });
    console.log("OK   " + file);
  } catch (e) {
    failed++;
    console.log("FAIL " + file + "\n     " + String(e.message).split("\n")[0]);
  }
}
process.exit(failed ? 1 : 0);
