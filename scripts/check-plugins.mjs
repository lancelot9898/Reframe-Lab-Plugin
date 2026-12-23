// Checks the plugin files are well formed: every plugin in the marketplace exists and
// has a name and a version, every skill has a name that matches its folder and a
// description of 1024 characters or fewer, every file a skill points to exists, and
// the deals board page says which page it is. Run with: node scripts/check-plugins.mjs
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const fail = (m) => errors.push(m);

const market = JSON.parse(readFileSync(join(root, ".claude-plugin/marketplace.json"), "utf8"));
for (const p of market.plugins) {
  const dir = join(root, p.source);
  const manifest = join(dir, ".claude-plugin/plugin.json");
  if (!existsSync(manifest)) { fail(`${p.name}: no .claude-plugin/plugin.json`); continue; }
  const pj = JSON.parse(readFileSync(manifest, "utf8"));
  if (pj.name !== p.name) fail(`${p.name}: plugin.json names it ${pj.name}`);
  if (!/^\d+\.\d+\.\d+$/.test(pj.version || "")) fail(`${p.name}: version "${pj.version}" is not x.y.z`);
  const skills = join(dir, "skills");
  for (const s of existsSync(skills) ? readdirSync(skills) : []) {
    const file = join(skills, s, "SKILL.md");
    if (!existsSync(file)) { fail(`${p.name}/${s}: no SKILL.md`); continue; }
    const text = readFileSync(file, "utf8");
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!fm) { fail(`${p.name}/${s}: SKILL.md has no frontmatter`); continue; }
    const name = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim();
    let desc = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim();
    // A description in double quotes is counted as Claude reads it, without the quotes and escapes.
    if (desc && /^".*"$/.test(desc)) { try { desc = JSON.parse(desc); } catch { fail(`${p.name}/${s}: description is in double quotes but doesn't read as one quoted value`); } }
    if (name !== s) fail(`${p.name}/${s}: name is "${name}", not the folder's name`);
    if (!desc) fail(`${p.name}/${s}: no description`);
    else if (desc.length > 1024) fail(`${p.name}/${s}: description is ${desc.length} characters; claude.ai cuts it at 1024, and the phrases that call the skill sit at the end`);
    // Files the skill points to: a path with a folder in backticks, or an .html file, or an .md file in backticks, on a line that says it's in this skill's folder.
    const refs = new Set([
      ...[...text.matchAll(/`((?:\.\.\/)?[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+\.(?:md|html|json))`/g)].map((m) => m[1]),
      ...text.split("\n").filter((l) => /this skill's folder/.test(l)).flatMap((l) => [...l.matchAll(/(?<![\w\/.-])([A-Za-z0-9_-]+\.html)\b(?! in your working folder)/g)].map((m) => m[1])),
      ...text.split("\n").filter((l) => /this skill's folder/.test(l)).flatMap((l) => [...l.matchAll(/`([A-Za-z0-9_-]+\.md)`/g)].map((m) => m[1])),
    ]);
    for (const ref of refs) {
      if (!existsSync(join(skills, s, ref))) fail(`${p.name}/${s}: points to ${ref}, which isn't there`);
    }
  }
}

const board = join(root, "plugins/reframe-realty/skills/deals/dealboard.html");
// The deals board lives in the team plugin, which has its own repository. Check it only where that plugin is present.
if (existsSync(join(root, "plugins/reframe-realty"))) {
  if (!existsSync(board)) fail("deals/dealboard.html is missing");
  else if (!/^<!-- deals board page \d+ -->$/.test(readFileSync(board, "utf8").split("\n")[1] || "")) {
    fail("deals/dealboard.html: the second line must be <!-- deals board page N -->");
}
}

if (errors.length) {
  for (const e of errors) console.log(`::error::${e}`);
  process.exit(1);
}
console.log(`Plugin files look right (${market.plugins.length} plugins).`);
