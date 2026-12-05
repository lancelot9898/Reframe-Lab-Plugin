// Reads a signed contract PDF into lines of text, then keeps the part that
// carries the dates. Nothing here touches the network or the disk.
//
// Colorado's Contract to Buy and Sell keeps every deadline in one table, in
// section 3 (Dates, Deadlines and Applicability), so for that form we return
// section 3 only. Other forms (Washington's Form 21 and the rest) get the first
// page, where the specific terms sit, plus every other line that carries a
// date, a day count or a deadline word. Counterproposals, amendments and
// addenda are short and come back whole.
//
// Dollar figures, email addresses and phone numbers are blanked in all of it.

import { getDocumentProxy } from "unpdf";

const MAX_PAGES = 60;

// ---------- PDF to lines ----------

function joinLine(items) {
  items.sort((a, b) => a.x - b.x);
  let out = "";
  let end = null;
  for (const it of items) {
    const s = it.str;
    if (!s) continue;
    if (end !== null) {
      const gap = it.x - end;
      if (gap > 12) out += " | ";
      else if (gap > 1.5 && !out.endsWith(" ") && !s.startsWith(" ")) out += " ";
    }
    out += s;
    end = it.x + (it.w || s.length * 4.5);
  }
  return out.replace(/[ \t]+/g, " ").replace(/( \| )+/g, " | ").trim();
}

function groupLines(items) {
  // Top of the page first. Items within a few points of each other share a line.
  items.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  let cur = [];
  let y = null;
  let tol = 2.5;
  for (const it of items) {
    if (y !== null && Math.abs(it.y - y) > tol) {
      lines.push(joinLine(cur));
      cur = [];
      y = null;
    }
    if (y === null) {
      y = it.y;
      tol = Math.max(2.5, (it.h || 10) * 0.4);
    }
    cur.push(it);
  }
  if (cur.length) lines.push(joinLine(cur));
  return lines.filter((l) => l && l !== "|");
}

export async function pdfLines(bytes) {
  const pdf = await getDocumentProxy(new Uint8Array(bytes));
  const pageCount = pdf.numPages;
  const pages = [];
  let chars = 0;
  for (let p = 1; p <= Math.min(pageCount, MAX_PAGES); p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const items = [];
    for (const i of tc.items) {
      if (typeof i.str !== "string" || !i.str.trim()) continue;
      items.push({ str: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: i.height || Math.abs(i.transform[3]) });
      chars += i.str.trim().length;
    }
    // Filled-in form fields that were never flattened live in annotations, not in the text.
    try {
      const anns = await page.getAnnotations({ intent: "display" });
      for (const a of anns) {
        if (a.subtype !== "Widget" || !Array.isArray(a.rect)) continue;
        const [x1, y1, x2, y2] = a.rect;
        let v = null;
        if (a.fieldType === "Tx" && typeof a.fieldValue === "string" && a.fieldValue.trim()) v = a.fieldValue.trim().replace(/\s+/g, " ");
        else if (a.fieldType === "Btn" && a.checkBox && a.fieldValue && a.fieldValue !== "Off") v = "[X]";
        if (!v) continue;
        items.push({ str: v, x: x1 + 1, y: y1 + (y2 - y1) * 0.25, w: Math.max(x2 - x1 - 2, v.length * 4.5), h: Math.min(12, y2 - y1) });
        chars += v.length;
      }
    } catch {
      // A page with broken annotations still has its text.
    }
    pages.push(groupLines(items));
    page.cleanup?.();
  }
  await pdf.destroy?.();
  return { pageCount, pages, chars, truncatedPages: pageCount > MAX_PAGES };
}

// ---------- blanking ----------

export function blank(s) {
  return s
    .replace(/\$\s*(?:\|\s*)?\d[\d,]*(?:\.\d{1,2})?/g, "$[blanked]")
    .replace(/\b\d{1,3}(?:,\d{3})+(?:\.\d{2})?\b/g, "[figure]")
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]")
    .replace(/\(?\b\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g, "[phone]");
}

// ---------- picking the part with the dates ----------

const DATE_RE = /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.? \d{1,2},? \d{4}\b/i;
const TERMS_RE = /deadline|closing date|possession|mutual (?:acceptance|execution)|\bMEC\b|\b\d+\s*(?:business |calendar )?days?\b|computation of time|legal holiday|saturday|n\/a/i;

function flat(pages) {
  const rows = [];
  pages.forEach((lines, p) => lines.forEach((text) => rows.push({ p, text })));
  return rows;
}

function withMarkers(rows) {
  const out = [];
  let last = -1;
  for (const r of rows) {
    if (r.p !== last) {
      out.push(`--- page ${r.p + 1} ---`);
      last = r.p;
    }
    out.push(r.text);
  }
  return out;
}

function signatureLines(rows) {
  // Dates beside signatures, from the contract's own pages (not an e-signature certificate).
  const cert = rows.findIndex((r) => /certificate of completion|envelope summary|signer events/i.test(r.text));
  const body = cert >= 0 ? rows.slice(0, cert) : rows;
  const lastPage = body.at(-1)?.p ?? 0;
  return body
    .filter((r) => r.p >= Math.max(0, lastPage - 2) && DATE_RE.test(r.text) && !/deadline/i.test(r.text) && /signature|signed|accept|execut|^\s*date\b/i.test(r.text))
    .slice(-12)
    .map((r) => `p${r.p + 1}: ${r.text}`);
}

export function datesPart(pages, { whole = false } = {}) {
  const rows = flat(pages);
  const head = rows.slice(0, 4).map((r) => r.text).filter(Boolean);
  const sigs = signatureLines(rows);
  if (whole) return { part: "whole file", head, lines: withMarkers(rows), signatureDates: sigs };

  // Colorado: section 3 up to section 4.
  let start = rows.findIndex((r) => /^\s*3\.?\s+DATES,?\s+DEADLINES/i.test(r.text));
  if (start < 0) start = rows.findIndex((r) => /DATES,\s*DEADLINES AND APPLICABILITY/i.test(r.text));
  if (start >= 0) {
    let end = rows.findIndex((r, i) => i > start && /^\s*4\.?\s+PURCHASE PRICE|PURCHASE PRICE AND TERMS/i.test(r.text));
    if (end < 0) end = Math.min(rows.length, start + 260);
    return { part: "dates and deadlines (section 3)", head, lines: withMarkers(rows.slice(start, end)), signatureDates: sigs };
  }

  // Any other form: the first page whole, then every line with a date, a day count or a deadline word.
  const first = rows.filter((r) => r.p === 0);
  const rest = rows.filter((r) => r.p > 0 && (DATE_RE.test(r.text) || TERMS_RE.test(r.text)));
  return { part: "first page, then the lines with dates, day counts and deadlines", head, lines: withMarkers([...first, ...rest]), signatureDates: sigs };
}

// ---------- which checklist items ----------

export function kindOf(name) {
  const n = (name || "").toLowerCase();
  if (/listing|rescission|termination|cancel/.test(n)) return null;
  if (/counter/.test(n)) return "counterproposal";
  if (/amend|extend|addend|notice of new/.test(n)) return "amendment";
  if (/contract to buy and sell|purchase and sale agreement|purchase agreement|purchase contract|sales? contract|offer to purchase/.test(n)) return "contract";
  return null;
}

export function cap(lines, max) {
  let n = 0;
  const out = [];
  for (const l of lines) {
    if (n + l.length + 1 > max) return { text: out.join("\n"), cut: true };
    out.push(l);
    n += l.length + 1;
  }
  return { text: out.join("\n"), cut: false };
}

