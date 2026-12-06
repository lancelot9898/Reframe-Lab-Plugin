// Checks the plugin files are well formed: every plugin in the marketplace exists and
// has a name and a version, every skill has a name that matches its folder and a
// description, every file a skill points to exists, and the deals board page says
// which page it is. Run with: node scripts/check-plugins.mjs
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const errors = [];
const warn = (m) => console.log(`::warning::${m}`);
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
    const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim();
    if (name !== s) fail(`${p.name}/${s}: name is "${name}", not the folder's name`);
    if (!desc) fail(`${p.name}/${s}: no description`);
    else if (desc.length > 1024) warn(`${p.name}/${s}: description is ${desc.length} characters; past 1024 some apps cut it off`);
    // Files the skill points to, written in backticks with a folder or as an .html file.
    for (const m of text.matchAll(/`((?:\.\.\/)?[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+\.(?:md|html|json)|[A-Za-z0-9_-]+\.html)`/g)) {
      if (!existsSync(join(skills, s, m[1]))) fail(`${p.name}/${s}: points to ${m[1]}, which isn't there`);
    }
  }
}

const board = join(root, "plugins/reframe-realty/skills/deals/dealboard.html");
if (existsSync(board) && !/^<!-- deals board page \d+ -->$/.test(readFileSync(board, "utf8").split("\n")[1] || "")) {
  fail("deals/dealboard.html: the second line must be <!-- deals board page N -->");
}

if (errors.length) {
  for (const e of errors) console.log(`::error::${e}`);
  process.exit(1);
}
console.log(`Plugin files look right (${market.plugins.length} plugins).`);
