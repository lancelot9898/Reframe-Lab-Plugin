// Offline tests for the contract reader. Every PDF in fixtures/ is invented.
// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pdfLines, looksScanned, datesPart, blank, kindOf } from "../server/contract.js";

const fixture = (name) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url));

async function read(name, opts = {}) {
  const pdf = await pdfLines(fixture(name));
  const part = datesPart(pdf.pages, opts);
  const text = part.lines.map(blank).join("\n");
  const [main, later = ""] = text.split("--- later in the same file ---");
  return { pdf, part, text, main, later };
}

const noFigures = (text) => {
  assert.doesNotMatch(text, /\$\s*\d/, "a dollar figure came through");
  assert.doesNotMatch(text, /\b\d{1,3}(?:,\d{3})+\b/, "a comma figure came through");
};

test("Colorado contract: section 3 only, with N/A and Deleted rows", async () => {
  const { part, main, text } = await read("co.pdf");
  assert.equal(part.found, true);
  assert.match(main, /Inspection Objection Deadline \| 03\/08\/2027/);
  assert.match(main, /Closing Date \| 04\/21\/2027/);
  assert.match(main, /Association Documents Deadline \| N\/A/);
  assert.match(main, /Possession Date \| Deleted/);
  assert.match(main, /Inspection Resolution Deadline \| MEC \+ 14 days/);
  assert.doesNotMatch(text, /PURCHASE PRICE AND TERMS/);
  assert.ok(part.signatureDates.length >= 2);
  noFigures(text);
});

test("E-contract layout: image checkboxes, wrapped cells, weekday column", async () => {
  const { main, later, text } = await read("econtract.pdf");
  const lines = main.split("\n");
  assert.ok(lines.includes("11 | § 10 | Seller's Property Disclosure Deadline | 02/25/2027 delivered | Thursday"), "an overflowing cell ran into the weekday");
  assert.ok(lines.includes("25 | § 9 | New ILC or New Survey Deadline | 03/10/2027 | Wednesday"), "a wrapped cell split off its row");
  assert.ok(lines.includes("26 | § 9 | New ILC or New Survey Objection Deadline | 03/12/2027 | Friday"));
  assert.match(main, /such deadline \[X\]Will \[ \]Will Not be extended/);
  assert.doesNotMatch(later, /38-30-113|25-11-114/, "a statute number was read as a date");
  assert.match(later, /Date: 02\/26\/2027/);
  noFigures(text);
});

test("Fillable form: dates in unflattened fields, ticked checkbox field", async () => {
  const { main, text } = await read("fill.pdf");
  assert.match(main, /Inspection Objection Deadline \| 03\/08\/2027/);
  assert.match(main, /Closing Date \| 04\/21\/2027/);
  assert.match(main, /\[X\]Will/);
  noFigures(text);
});

test("Radio buttons: only the chosen one is marked", async () => {
  const { main } = await read("radio.pdf");
  assert.match(main, /\[X\]Will Not/);
  assert.doesNotMatch(main, /\[X\]Will(?! Not)/);
});

test("Washington Form 21: first page plus dated lines, money blanked", async () => {
  const { part, text } = await read("wa.pdf");
  assert.equal(part.found, false);
  assert.ok(part.dated >= 3);
  assert.match(text, /Closing Date: 12\/30\/2026/);
  assert.match(text, /Purchase Price: \$\[blanked\]/);
  assert.match(text, /10 days after mutual acceptance/);
  noFigures(text);
});

test("Amendment read whole, new price blanked", async () => {
  const { text } = await read("amend.pdf", { whole: true });
  assert.match(text, /Inspection Objection Deadline 03\/10\/2027/);
  assert.match(text, /Purchase Price changed to \$\[blanked\]/);
  noFigures(text);
});

test("A counterproposal bundled after the contract comes back whole", async () => {
  const { later } = await read("pkg.pdf");
  assert.match(later, /COUNTERPROPOSAL/);
  assert.match(later, /Inspection Objection Deadline is changed to 03\/15\/2027/);
  assert.match(later, /Closing Date is changed to 05\/01\/2027/);
});

test("A paragraph mentioning an addendum is not a later document", async () => {
  const { later } = await read("falsestart.pdf");
  assert.doesNotMatch(later, /The parties agree that this provision applies/);
  assert.match(later, /COUNTERPROPOSAL/);
  assert.match(later, /Closing Date is changed to 05\/01\/2027/);
});

test("Other date formats are found, bare figures blanked", async () => {
  const { part, text } = await read("odd.pdf");
  assert.equal(part.found, false);
  assert.match(text, /2027-03-10/);
  assert.match(text, /March 10th, 2027/);
  assert.match(text, /03-16-2027/);
  assert.match(text, /Purchase Price \[figure\]/);
  noFigures(text);
});

test("Scans are recognised; text contracts are not", async () => {
  for (const f of ["scan.pdf", "scancert.pdf"]) assert.equal(looksScanned(await pdfLines(fixture(f))), true, f);
  for (const f of ["co.pdf", "wa.pdf", "econtract.pdf"]) assert.equal(looksScanned(await pdfLines(fixture(f))), false, f);
});

test("blank() hides money, emails and phones, and keeps dates", () => {
  assert.equal(blank("Purchase Price $ 425,000.00"), "Purchase Price $[blanked]");
  assert.equal(blank("Earnest Money 10000"), "Earnest Money [figure]");
  assert.equal(blank("Seller credit 7,500"), "Seller credit [figure]");
  assert.equal(blank("Total 123456.78"), "Total [figure]");
  assert.equal(blank("pat@example.com 303-555-0100"), "[email] [phone]");
  assert.equal(blank("Closing Date 04/21/2027"), "Closing Date 04/21/2027");
  assert.equal(blank("Inspection Objection Deadline 03-10-2027"), "Inspection Objection Deadline 03-10-2027");
});

test("Statute numbers on later pages are not dates", () => {
  const pages = [
    ["3. DATES, DEADLINES AND APPLICABILITY.", "36 | Closing Date | 04/21/2027", "4. PURCHASE PRICE AND TERMS."],
    ["Notice under C.R.S. §38-30-113(5)(a) and §25-11-114(2).", "Seller's Signature Date: 02/26/2027"],
  ];
  const later = datesPart(pages).lines.join("\n").split("--- later in the same file ---")[1] || "";
  assert.doesNotMatch(later, /38-30-113/);
  assert.match(later, /02\/26\/2027/);
});

test("kindOf() picks the contract items and skips the rest", () => {
  assert.equal(kindOf("Contract to Buy and Sell Real Estate"), "contract");
  assert.equal(kindOf("Residential Purchase and Sale Agreement"), "contract");
  assert.equal(kindOf("Counterproposal"), "counterproposal");
  assert.equal(kindOf("Agreement to Amend/Extend Contract"), "amendment");
  assert.equal(kindOf("Inspection Addendum"), "addendum");
  assert.equal(kindOf("Exclusive Right to Sell Listing Contract"), null);
  assert.equal(kindOf("Notice of Termination"), null);
  assert.equal(kindOf("Earnest Money Receipt"), null);
});
