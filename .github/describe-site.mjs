// Puts the tags search engines and link previews read, kept in site-head.html, in the page starsmith writes.
// They replace the ones starsmith derives from its own options, whose title is also the heading of the README.
// Usage: node .github/describe-site.mjs docs/index.html
import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2];
const page = readFileSync(file, "utf8");
const tags = readFileSync(new URL("site-head.html", import.meta.url), "utf8").trim();

const end = page.indexOf("</head>");
if (end < 0) throw Error(`${file} has no head`);

const replaced = [
  /<title>[^<]*<\/title>\n?/g,
  /<meta (?:name="(?:description|twitter:[^"]*)"|property="og:[^"]*")[^>]*>\n?/g,
  /<link rel="canonical"[^>]*>\n?/g,
  /<link rel="icon"[^>]*>\n?/g,
  /<script type="application\/ld\+json">.*?<\/script>\n?/gs,
];
const head = replaced.reduce((rest, tag) => rest.replace(tag, ""), page.slice(0, end));
writeFileSync(file, `${head}${tags}\n${page.slice(end)}`);
