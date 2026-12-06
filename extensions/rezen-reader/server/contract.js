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

import { getDocumentProxy, getResolvedPDFJS } from "unpdf";

const MAX_PAGES = 60;

// ---------- PDF to lines ----------

const WEEKDAY = /^(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day$/;

function joinLine(items) {
  // Left to right; items in the same column (a wrapped cell) top to bottom.
  items.sort((a, b) => a.x - b.x || b.y - a.y);
  let out = "";
  let end = null;
  for (const it of items) {
    const s = it.str;
    if (!s) continue;
    if (end !== null) {
      const gap = it.x - end;
      // A weekday is its own column even when the cell before it overflows into it.
      if (gap > 12 || (gap > -2 && WEEKDAY.test(s.trim()))) out += " | ";
      else if ((gap > 1.5 || gap < -1) && !out.endsWith(" ") && !s.startsWith(" ")) out += " ";
    }
    out += s;
    end = Math.max(end ?? 0, it.x + (it.w || s.length * 4.5));
  }
  return out.replace(/[ \t]+/g, " ").replace(/( \| )+/g, " | ").trim();
}

function groupLines(items) {
  if (!items.length) return [];
  // Top of the page first. Items within a few points of each other share a line.
  items.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  let cur = null;
  for (const it of items) {
    if (cur && Math.abs(it.y - cur.y) > cur.tol) cur = null;
    if (!cur) {
      cur = { y: it.y, tol: Math.max(2.5, (it.h || 10) * 0.4), items: [] };
      lines.push(cur);
    }
    cur.items.push(it);
  }
  // A table cell that wraps sits a few points above or below its row. A line that
  // starts well in from the left margin, within 8 points of a line that doesn't,
  // belongs to that line.
  const left = Math.min(...items.map((i) => i.x));
  const right = Math.max(...items.map((i) => i.x + (i.w || 0)));
  const inset = left + 0.2 * Math.max(1, right - left);
  const isFragment = (l) => Math.min(...l.items.map((i) => i.x)) > inset;
  const keep = [];
  for (const l of lines) {
    if (!isFragment(l)) {
      keep.push(l);
      continue;
    }
    let best = null;
    for (const m of lines) {
      if (m === l || isFragment(m)) continue;
      const d = Math.abs(m.y - l.y);
      if (d <= 8 && (!best || d < best.d)) best = { m, d };
    }
    if (best) best.m.items.push(...l.items);
    else keep.push(l);
  }
  return keep.map((l) => joinLine(l.items)).filter((l) => l && l !== "|");
}

// Ticked and empty boxes drawn as small images (as e-contract forms do). A box is
// read as ticked when most of it is ink and as empty when only its border is.
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
function inkShare(img) {
  if (!img || !img.data || !img.width || !img.height || (img.kind !== 2 && img.kind !== 3)) return null;
  const n = img.width * img.height;
  const ch = img.kind === 3 ? 4 : 3;
  if (img.data.length < n * ch) return null;
  let dark = 0;
  for (let i = 0; i < n; i++) if (img.data[i * ch] < 128 && img.data[i * ch + 1] < 128 && img.data[i * ch + 2] < 128) dark++;
  return dark / n;
}
async function boxMarks(page, OPS) {
  const marks = [];
  const ol = await page.getOperatorList();
  let ctm = [1, 0, 0, 1, 0, 0];
  const stack = [];
  for (let k = 0; k < ol.fnArray.length; k++) {
    const f = ol.fnArray[k];
    const a = ol.argsArray[k];
    if (f === OPS.save) stack.push(ctm);
    else if (f === OPS.restore) ctm = stack.pop() || ctm;
    else if (f === OPS.transform) ctm = mul(ctm, a);
    else if (f === OPS.paintFormXObjectBegin) {
      stack.push(ctm);
      if (a && a[0] && a[0].length === 6) ctm = mul(ctm, Array.from(a[0]));
    } else if (f === OPS.paintFormXObjectEnd) ctm = stack.pop() || ctm;
    else if (f === OPS.paintImageXObject) {
      const xs = [ctm[4], ctm[0] + ctm[4], ctm[2] + ctm[4], ctm[0] + ctm[2] + ctm[4]];
      const ys = [ctm[5], ctm[1] + ctm[5], ctm[3] + ctm[5], ctm[1] + ctm[3] + ctm[5]];
      const x0 = Math.min(...xs), w = Math.max(...xs) - x0, y0 = Math.min(...ys), h = Math.max(...ys) - y0;
      if (w < 5 || w > 16 || h < 5 || h > 16 || Math.abs(w - h) > 3) continue;
      const id = a[0];
      let img = null;
      try {
        img = page.objs.has(id) ? page.objs.get(id) : page.commonObjs.has(id) ? page.commonObjs.get(id) : null;
      } catch {
        img = null;
      }
      const share = inkShare(img);
      if (share === null) continue;
      const str = share > 0.45 ? "[X]" : share < 0.35 ? "[ ]" : null;
      if (str) marks.push({ str, x: x0, y: y0 + 0.5, w: Math.max(w, 12), h: 10 });
    }
  }
  return marks;
}

export async function pdfLines(bytes) {
  const pdf = await getDocumentProxy(new Uint8Array(bytes));
  let OPS = null;
  try {
    OPS = (await getResolvedPDFJS()).OPS;
  } catch {
    OPS = null;
  }
  try {
    const pageCount = pdf.numPages;
    const pages = [];
    const pageChars = [];
    let unreadable = 0;
    for (let p = 1; p <= Math.min(pageCount, MAX_PAGES); p++) {
      const items = [];
      let chars = 0;
      try {
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        for (const i of tc.items) {
          if (typeof i.str !== "string" || !i.str.trim() || !Array.isArray(i.transform)) continue;
          items.push({ str: i.str, x: i.transform[4] || 0, y: i.transform[5] || 0, w: i.width || 0, h: i.height || Math.abs(i.transform[3] || 0) });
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
            else if (a.fieldType === "Btn" && a.radioButton && a.fieldValue && a.fieldValue !== "Off" && a.fieldValue === a.buttonValue) v = "[X]";
            if (!v) continue;
            items.push({ str: v, x: x1 + 1, y: y1 + (y2 - y1) * 0.25, w: Math.max(x2 - x1 - 2, v.length * 4.5), h: Math.min(12, y2 - y1) });
            chars += v.length;
          }
        } catch {
          // A page with broken annotations still has its text.
        }
        if (OPS) {
          try {
            for (const m of await boxMarks(page, OPS)) items.push(m);
          } catch {
            // Boxes we can't read are left out; the text still stands.
          }
        }
        page.cleanup?.();
      } catch {
        unreadable++;
      }
      pages.push(groupLines(items));
      pageChars.push(chars);
    }
    return { pageCount, pages, pageChars, chars: pageChars.reduce((a, b) => a + b, 0), unreadable, truncatedPages: pageCount > MAX_PAGES };
  } finally {
    await pdf.destroy?.();
  }
}

// The page where an e-signature certificate starts, if one is appended. Its pages
// are full of text and dates that aren't the contract's.
const CERT_RE = /certificate of completion|envelope summary|signer events/i;
export function certPage(pages) {
  const i = pages.findIndex((lines) => lines.slice(0, 12).some((l) => CERT_RE.test(l)));
  return i > 0 ? i : pages.length;
}

// A page of a real contract carries thousands of characters. A scan carries a
// stamped header at most. Less than 150 a page on average, before any
// certificate, means a scan.
export function looksScanned({ pages, pageChars }) {
  const body = pageChars.slice(0, certPage(pages));
  if (!body.length) return true;
  return body.reduce((a, b) => a + b, 0) / body.length < 150;
}

// ---------- blanking ----------

export function blank(s) {
  return s
    .replace(/\$\s*(?:\|\s*)?\d[\d,]*(?:\.\d{1,2})?/g, "$[blanked]")
    .replace(/\b\d{1,3}(?:,\d{3})+(?:\.\d{2})?\b/g, "[figure]")
    .replace(/\b\d{4,}\.\d{2}\b/g, "[figure]")
    .replace(/((?:price|earnest|deposit|loan amount|amount|down payment|concession|credit)[^|\d\/]{0,25})\b\d{3,}(?:\.\d{1,2})?\b(?![\/-]\d)/gi, "$1[figure]")
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]")
    .replace(/\(?\b\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g, "[phone]");
}

// ---------- picking the part with the dates ----------

// Real months and days only, so statute numbers like 38-30-113 don't read as dates.
const DATE_RE = /\b(?:0?[1-9]|1[0-2])\/(?:0?[1-9]|[12]\d|3[01])\/(?:\d{4}|\d{2})\b|\b(?:0?[1-9]|1[0-2])-(?:0?[1-9]|[12]\d|3[01])-(?:\d{4}|\d{2})\b|\b\d{4}-\d{1,2}-\d{1,2}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.? \d{1,2}(?:st|nd|rd|th)?,? \d{4}\b/i;
const LATER_DOC_RE = /counter ?proposal|counter ?offer|agreement to amend|amend\/extend|amendment|addendum/i;
const TERMS_RE = /deadline|closing date|possession|mutual (?:acceptance|execution)|\bMEC\b|\b\d+\s*(?:business |calendar )?days?\b|computation of time|legal holiday|saturday|n\/a/i;

function flat(pages) {
  const rows = [];
  pages.forEach((lines, p) => lines.forEach((text, idx) => rows.push({ p, idx, text })));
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
    const lines = withMarkers(rows.slice(start, end));
    // One upload is often the whole signed package. A counterproposal or amendment
    // later in the same file comes back whole from its first page; otherwise the
    // later pages give only their lines with a date or a deadline.
    const after = rows.slice(end);
    // A later document starts where its title sits on a short line of its own near the top of a page.
    const docStart = after.findIndex((r) => r.idx < 4 && r.text.length < 60 && LATER_DOC_RE.test(r.text));
    let later = [];
    if (docStart >= 0) {
      const firstPage = after[docStart].p;
      later = [...after.slice(0, docStart).filter((r) => DATE_RE.test(r.text)), ...after.filter((r) => r.p >= firstPage)];
    } else {
      later = after.filter((r) => DATE_RE.test(r.text));
    }
    if (later.length) lines.push("--- later in the same file ---", ...withMarkers(later));
    return { part: "dates and deadlines (section 3), then the later pages' dates", head, lines, signatureDates: sigs, found: true };
  }

  // Any other form: the first page whole, then every line with a date, a day count or a deadline word.
  const first = rows.filter((r) => r.p === 0);
  const rest = rows.filter((r) => r.p > 0 && (DATE_RE.test(r.text) || TERMS_RE.test(r.text)));
  const cp = certPage(pages);
  const dated = rows.filter((r) => r.p < cp && DATE_RE.test(r.text)).length;
  return { part: "first page, then the lines with dates, day counts and deadlines", head, lines: withMarkers([...first, ...rest]), signatureDates: sigs, found: false, dated };
}

// ---------- which checklist items ----------

export function kindOf(name) {
  const n = (name || "").toLowerCase();
  if (/listing|rescission|termination|cancel/.test(n)) return null;
  if (/counter/.test(n)) return "counterproposal";
  if (/amend|extend|notice of new/.test(n)) return "amendment";
  if (/addend/.test(n)) return "addendum";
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

