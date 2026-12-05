#!/usr/bin/env node
/**
 * Turn bare backticked note ids in note bodies (`mcp-oauth-scopes`) into relative links
 * ([`mcp-oauth-scopes`](../practices/mcp-oauth-scopes.md)) so agents reading a note outside
 * the repo can follow them. Skips frontmatter, fenced code, ## Sources and self-references.
 * Idempotent; run by `npm run check`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { entries = [] } = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
const pathById = new Map(entries.map((e) => [e.id, e.path]));
const BARE_ID = /(?<!\[)`([a-z0-9]+(?:-[a-z0-9]+)*)`(?!\]|\()/g;
// Single-word ids (`sentry`, `openapi`) are also field names and commands, so only link them
// where notes cite ids: "Sentry (`sentry`)" or inside a list of already-linked ids.
const CITATION_CONTEXT = /(\(|\.md\),\s|\.md\)\s(and|or)\s)$/;

let changedFiles = 0;
let linked = 0;

function linkLine(line, selfId) {
  return line.replace(BARE_ID, (match, id, offset, whole) => {
    const target = pathById.get(id);
    if (!target || id === selfId) return match;
    if (!id.includes("-") && !CITATION_CONTEXT.test(whole.slice(0, offset))) return match;
    linked++;
    return `[\`${id}\`](../${target})`;
  });
}

for (const entry of entries) {
  const file = join(root, entry.path);
  const text = readFileSync(file, "utf8");
  const fmEnd = text.startsWith("---") ? text.indexOf("\n---", 3) + 4 : 0;
  const head = text.slice(0, fmEnd);
  const body = text.slice(fmEnd).split("\n");

  let inFence = false;
  let inSources = false;
  const out = body.map((line) => {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (/^## /.test(line)) inSources = /^## Sources\s*$/.test(line);
    if (inFence || inSources) return line;
    let prev;
    do {
      prev = line;
      line = linkLine(prev, entry.id);
    } while (line !== prev);
    return line;
  });

  const next = head + out.join("\n");
  if (next !== text) {
    writeFileSync(file, next, "utf8");
    changedFiles++;
  }
}

console.log(`link-ids: linked ${linked} id(s) in ${changedFiles} note(s)`);
