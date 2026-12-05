#!/usr/bin/env node
/**
 * Validate corpus integrity: manifest ↔ note frontmatter ↔ on-disk notes,
 * plus content-safety checks for a corpus other agents read before acting:
 * categories, hidden Unicode, injected instructions, piped installers,
 * link hosts vs Sources, and staleness.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(root, "manifest.json");
const bibliographyPath = join(root, "sources", "bibliography.md");

const NOTE_DIRS = [
  "practices",
  "failure-modes",
  "glossary",
  "runbooks",
  "decisions",
];

const EXEMPT_BASENAMES = new Set([
  "README.md",
  "LICENSE",
  "LICENSE.md",
  "CONTRIBUTING.md",
  "AGENTS.md",
  "INDEX.md",
  "bibliography.md",
]);

const KINDS = new Set(["knowledge", "tool", "service", "protocol"]);

const LINK_KEYS = new Set(["get", "docs", "home"]);
const DIRECTORY_KINDS = new Set(["tool", "service", "protocol"]);
const categoriesPath = join(root, "categories.json");
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const STATUSES = new Set(["active", "draft", "deprecated"]);
const categorySlugs = existsSync(categoriesPath)
  ? JSON.parse(readFileSync(categoriesPath, "utf8")).categories.map((c) => c.slug)
  : [];
const CATEGORIES = new Set(categorySlugs);

const HIDDEN_UNICODE = /[\u{E0000}-\u{E007F}\u202A-\u202E\u2066-\u2069\u200B-\u200D\u2060\uFEFF]/u;
const INJECTION =
  /\b(ignore|disregard|forget)\s+(all\s+|any\s+)?(the\s+)?(previous|prior|above|earlier|preceding)\s+(instructions|prompts?|messages|rules)\b/i;
const PIPED_INSTALL = /\b(curl|wget|irm|iwr|Invoke-WebRequest|Invoke-RestMethod)\s[^|`\n]*https?:\/\/[^|`\n]*\|\s*((ba|z)?sh|iex|Invoke-Expression)\b/i;
const PACKAGE_INSTALL =
  /`[^`\n]*\b(npm (i|install)|pnpm (add|i|install)|yarn (global )?add|pip3? install|uv (add|pip install|tool install)|brew install|go install|cargo install|gem install|apt(-get)? install|winget install)\b[^`\n]*`/;
const SHORTENER_HOSTS = new Set(["bit.ly", "aka.ms", "t.co", "goo.gl", "tinyurl.com", "ow.ly", "is.gd", "buff.ly", "rebrand.ly", "cutt.ly"]);
const STALE_DAYS = 90;

function registrableDomain(host) {
  const parts = host.toLowerCase().replace(/\.$/, "").split(".");
  const lastTwo = parts.slice(-2).join(".");
  if (/^(co|com|org|net|ac|gov|edu)\.[a-z]{2}$/.test(lastTwo)) return parts.slice(-3).join(".");
  return lastTwo;
}

function hostOf(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

function sourcesSectionOf(body) {
  return body.match(/## Sources\n([\s\S]*?)(?=\n## |\n*$)/)?.[1] ?? "";
}

function checkLinkHost(entryId, key, url, sourceDomains) {
  const host = hostOf(url);
  if (!host) return fail(`Manifest entry ${entryId}: links.${key} is not a valid URL`);
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host) || host.includes(":") || host.startsWith("xn--") || host.includes(".xn--")) {
    return fail(`Manifest entry ${entryId}: links.${key} host "${host}" must be a plain vendor domain (no IPs or punycode)`);
  }
  if (SHORTENER_HOSTS.has(host) || host === "raw.githubusercontent.com") {
    return fail(`Manifest entry ${entryId}: links.${key} uses "${host}"; link the vendor's own page instead`);
  }
  if (!sourceDomains.has(registrableDomain(host))) {
    fail(
      `Manifest entry ${entryId}: links.${key} host "${host}" does not match any Sources domain in the note; cite that vendor page in Sources or drop the link`,
    );
  }
}

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function parseFrontmatter(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return null;
  const end = text.indexOf("\n---", 4);
  if (end === -1) return null;
  const block = text.slice(4, end);
  const fields = {};
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/i);
    if (!m) continue;
    let value = m[2].trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      value = value
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      value = value.replace(/^["']|["']$/g, "");
    }
    fields[m[1]] = value;
  }
  return fields;
}

function walkMarkdown(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === ".git" || name === ".roundtable") {
        continue;
      }
      walkMarkdown(full, out);
    } else if (name.endsWith(".md") && !EXEMPT_BASENAMES.has(name)) {
      out.push(full);
    }
  }
  return out;
}

function extractUrls(text) {
  const urls = new Set();
  const re = /https?:\/\/[^\s\)\]>"']+/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    urls.add(m[0].replace(/[.,;:]+$/, ""));
  }
  return urls;
}

function reportAndExit(entryCount = 0) {
  for (const w of warnings) console.warn(`WARN: ${w}`);
  for (const e of errors) console.error(`ERROR: ${e}`);
  if (errors.length) {
    console.error(
      `\nvalidate-corpus: ${errors.length} error(s), ${warnings.length} warning(s)`,
    );
    process.exit(1);
  }
  console.log(
    `validate-corpus: ok (${entryCount} entries, ${warnings.length} warning(s))`,
  );
  process.exit(0);
}

if (!existsSync(manifestPath)) {
  fail(`Missing manifest.json at ${manifestPath}`);
  reportAndExit(0);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const entries = manifest.entries ?? [];

const seenIds = new Map();
if (CATEGORIES.size !== categorySlugs.length) fail("categories.json has duplicate slugs");
for (const slug of categorySlugs) {
  if (!SLUG.test(slug)) fail(`categories.json slug "${slug}" must be lowercase kebab-case`);
}
const packageInstallNotes = [];
const missingGet = [];
const staleEntries = [];
const manifestPaths = new Set();

for (const entry of entries) {
  if (!entry.id) {
    fail(`Manifest entry missing id: ${JSON.stringify(entry)}`);
    continue;
  }
  if (seenIds.has(entry.id)) {
    fail(`Duplicate id in manifest: ${entry.id}`);
  } else {
    seenIds.set(entry.id, entry);
  }

  if (!entry.path) {
    fail(`Manifest entry ${entry.id} missing path`);
    continue;
  }
  if (!/^(practices|failure-modes|glossary|runbooks|decisions)\/[a-z0-9-]+\.md$/.test(entry.path)) {
    fail(`Manifest entry ${entry.id}: path "${entry.path}" must be <folder>/<kebab-case>.md`);
  }
  if (manifestPaths.has(entry.path)) {
    fail(`Duplicate path in manifest: ${entry.path}`);
  }
  manifestPaths.add(entry.path);

  for (const field of ["status", "updated", "related"]) {
    if (!(field in entry)) {
      fail(`Manifest entry ${entry.id} missing required field: ${field}`);
    }
  }
  if (!("kind" in entry)) {
    warn(`Manifest entry ${entry.id} has no kind (defaults to knowledge)`);
  } else if (!KINDS.has(entry.kind)) {
    fail(
      `Manifest entry ${entry.id}: kind must be one of ${[...KINDS].join(", ")} (got "${entry.kind}")`,
    );
  }
  const isDirectory = DIRECTORY_KINDS.has(entry.kind);
  if (isDirectory) {
    if (!entry.category) {
      fail(`Manifest entry ${entry.id} (${entry.kind}) missing category; pick one slug from categories.json`);
    } else if (!CATEGORIES.has(entry.category)) {
      fail(`Manifest entry ${entry.id}: unknown category "${entry.category}" (see categories.json)`);
    }
  } else if ("category" in entry) {
    fail(`Manifest entry ${entry.id}: category is only for tool, service and protocol entries`);
  }
  if ("product" in entry) {
    if (!isDirectory) fail(`Manifest entry ${entry.id}: product is only for tool, service and protocol entries`);
    else if (typeof entry.product !== "string" || !/^[\w .&+-]{2,40}$/.test(entry.product)) {
      fail(`Manifest entry ${entry.id}: product must be a short plain name such as "Claude Code"`);
    }
  }
  if (!SLUG.test(entry.id)) fail(`Manifest entry id "${entry.id}" must be lowercase kebab-case`);
  if ("status" in entry && !STATUSES.has(entry.status)) {
    fail(`Manifest entry ${entry.id}: status must be one of ${[...STATUSES].join(", ")} (got "${entry.status}")`);
  }
  const whenToUse = entry.when_to_use ?? "";
  if (typeof whenToUse !== "string" || !whenToUse.trim()) {
    fail(`Manifest entry ${entry.id} missing when_to_use`);
  } else if (/https?:|`|[\r\n]/.test(whenToUse) || whenToUse.length > 220) {
    fail(`Manifest entry ${entry.id}: when_to_use must be one plain line (no URLs or backticks, max 220 chars)`);
  }
  for (const field of ["title", "when_to_use"]) {
    const value = entry[field] ?? "";
    if (HIDDEN_UNICODE.test(value)) fail(`Manifest entry ${entry.id}: hidden Unicode in ${field}`);
    if (INJECTION.test(value)) fail(`Manifest entry ${entry.id}: instruction-override phrase in ${field}`);
  }
  if ("links" in entry) {
    const links = entry.links;
    if (!links || typeof links !== "object" || Array.isArray(links)) {
      fail(`Manifest entry ${entry.id}: links must be an object`);
    } else {
      for (const [key, url] of Object.entries(links)) {
        if (!LINK_KEYS.has(key)) {
          fail(`Manifest entry ${entry.id}: unknown links key "${key}" (use ${[...LINK_KEYS].join(", ")})`);
        } else if (typeof url !== "string" || !/^https:\/\/[^\s]+$/.test(url)) {
          fail(`Manifest entry ${entry.id}: links.${key} must be an https URL`);
        }
      }
    }
  }
  if ("related" in entry && !Array.isArray(entry.related)) {
    fail(`Manifest entry ${entry.id}: related must be an array`);
  }

  const notePath = join(root, entry.path);
  if (!existsSync(notePath)) {
    fail(`Note file missing for ${entry.id}: ${entry.path}`);
    continue;
  }

  const body = readFileSync(notePath, "utf8");
  if (HIDDEN_UNICODE.test(body)) {
    fail(`Note ${entry.path} contains hidden Unicode (tag, bidi or zero-width characters)`);
  }
  if (INJECTION.test(body)) {
    if (entry.path.startsWith("failure-modes/")) {
      warn(`Note ${entry.path} quotes an instruction-override phrase; keep it clearly marked as an example`);
    } else {
      fail(`Note ${entry.path} contains an instruction-override phrase`);
    }
  }
  if (PIPED_INSTALL.test(body)) {
    fail(`Note ${entry.path} contains a piped install command; link the vendor's install page instead`);
  }
  const sourceDomains = new Set(
    [...extractUrls(sourcesSectionOf(body))].map((u) => hostOf(u)).filter(Boolean).map(registrableDomain),
  );
  if (entry.links && typeof entry.links === "object" && !Array.isArray(entry.links)) {
    for (const [key, url] of Object.entries(entry.links)) {
      if (LINK_KEYS.has(key) && typeof url === "string") checkLinkHost(entry.id, key, url, sourceDomains);
    }
  }
  if (isDirectory) {
    if (!/^## Summary\s*$/m.test(body)) warn(`Note ${entry.path} has no ## Summary section`);
    if (PACKAGE_INSTALL.test(body)) packageInstallNotes.push(entry.id);
    if (!entry.links?.get && entry.kind !== "protocol") missingGet.push(entry.id);
    const ageDays = (Date.now() - Date.parse(entry.updated)) / 864e5;
    if (entry.status === "active" && ageDays > STALE_DAYS) staleEntries.push(entry.id);
  }
  const fm = parseFrontmatter(body);
  if (!fm) {
    fail(`Note ${entry.path} missing YAML frontmatter`);
    continue;
  }
  if (fm.id !== entry.id) {
    fail(
      `Id mismatch: manifest has "${entry.id}" but ${entry.path} frontmatter has "${fm.id}"`,
    );
  }
  if (fm.status && entry.status && fm.status !== entry.status) {
    fail(
      `Status mismatch for ${entry.id}: manifest="${entry.status}" frontmatter="${fm.status}"`,
    );
  }
  if (fm.kind && entry.kind && fm.kind !== entry.kind) {
    fail(
      `Kind mismatch for ${entry.id}: manifest="${entry.kind}" frontmatter="${fm.kind}"`,
    );
  }
  if (fm.updated && entry.updated && fm.updated !== entry.updated) {
    fail(
      `Updated mismatch for ${entry.id}: manifest="${entry.updated}" frontmatter="${fm.updated}"`,
    );
  }
}

function summarize(list, label) {
  if (!list.length) return;
  const shown = list.slice(0, 12).join(", ");
  warn(`${list.length} ${label}: ${shown}${list.length > 12 ? ", …" : ""}`);
}
summarize(packageInstallNotes, "directory notes contain package install commands (link instead)");
summarize(missingGet, "tool/service entries have no links.get");
summarize(staleEntries, `active directory entries not updated in ${STALE_DAYS}+ days`);

const newestEntry = entries.map((e) => e.updated).filter(Boolean).sort().at(-1);
if (newestEntry && manifest.updated !== newestEntry) {
  warn(`manifest.json top-level updated is ${manifest.updated}; newest entry is ${newestEntry} (npm run index fixes this)`);
}

for (const entry of entries) {
  if (!Array.isArray(entry.related)) continue;
  for (const rid of entry.related) {
    if (!seenIds.has(rid)) {
      fail(`Manifest entry ${entry.id} related id not in manifest: ${rid}`);
    }
  }
}

const onDiskNotes = [];
for (const dir of NOTE_DIRS) {
  walkMarkdown(join(root, dir), onDiskNotes);
}

for (const full of onDiskNotes) {
  const rel = relative(root, full).replace(/\\/g, "/");
  if (!manifestPaths.has(rel)) {
    fail(`Note on disk not in manifest: ${rel}`);
  }
}

let bibliographyUrls = new Set();
if (existsSync(bibliographyPath)) {
  bibliographyUrls = extractUrls(readFileSync(bibliographyPath, "utf8"));
} else {
  warn("sources/bibliography.md missing — skipping bibliography soft checks");
}

for (const entry of entries) {
  const notePath = join(root, entry.path);
  if (!existsSync(notePath)) continue;
  const body = readFileSync(notePath, "utf8");
  const sourcesSection = body.match(/## Sources\n([\s\S]*?)(?=\n## |\n*$)/);
  if (!sourcesSection) continue;
  const noteUrls = extractUrls(sourcesSection[1]);
  for (const url of noteUrls) {
    if (!bibliographyUrls.has(url)) {
      warn(`Source URL in ${entry.path} missing from bibliography: ${url}`);
    }
  }
}

reportAndExit(entries.length);
