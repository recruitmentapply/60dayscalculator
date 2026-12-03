#!/usr/bin/env node
// ============================================
// Uniqueness check: stops template text from spreading across pages.
//
// Runs after `next build` (npm "postbuild") on the static HTML in out/.
// It compares every element marked `data-unique-scope` (each recruitment page and the method page)
// after removing anything marked `data-shared` (tools, navigation, source trail) and after
// replacing the page's own names (`data-names`), dates and numbers with placeholders.
// That is the "swap test" from README.md, done by machine: if a sentence still matches another
// page once names and numbers are swapped out, it is template text.
//
// Fails the build when:
//   R1  two pages share a heading (h1–h4, FAQ question) after normalising;
//   R2  two pages share a paragraph, list item, cell or caption of 8+ words after normalising;
//   R3  two pages share a run of 12+ consecutive words anywhere in their text;
//   R4  more than 6% of the shorter page's 8-word sequences also appear on the other page.
//
// Usage: node scripts/check-unique-pages.mjs [outDir]
//        UNIQUE_CHECK=warn npm run build   (report only, never fail; for emergencies)
// ============================================

import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const OUT = path.resolve(process.argv[2] || 'out');
const WARN_ONLY = process.env.UNIQUE_CHECK === 'warn';
const SHINGLE = 8;
const BLOCK_MIN_WORDS = 8;
const RUN_MIN_WORDS = 12;
const MAX_OVERLAP = 0.06;

const BLOCK_TAGS = 'h1,h2,h3,h4,p,li,td,th,summary,figcaption,dt,dd,caption';
const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'summary']);
const MONTHS =
  'january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec';
// Words every page may use about its own subject; treated like names.
const COMMON_NAMES = ['ibps', 'india'];

function htmlFiles(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '_next') continue;
      found.push(...htmlFiles(p));
    } else if (entry.name.endsWith('.html')) found.push(p);
  }
  return found;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function normaliser(names) {
  const list = [...names, ...COMMON_NAMES].map((n) => n.trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  const nameRe = list.length ? new RegExp(`(?<![\\p{L}\\p{N}])(${list.map(escapeRe).join('|')})(?![\\p{L}\\p{N}])`, 'giu') : null;
  return (text) => {
    let t = ` ${text.toLowerCase()} `;
    if (nameRe) t = t.replace(nameRe, ' ‹name› ');
    t = t
      .replace(new RegExp(`\\b\\d{1,2}(st|nd|rd|th)?\\s+(${MONTHS})\\.?(\\s+\\d{4})?\\b`, 'g'), ' ‹date› ')
      .replace(new RegExp(`\\b(${MONTHS})\\.?\\s+\\d{1,2}(,\\s*\\d{4})?\\b`, 'g'), ' ‹date› ')
      .replace(/\b\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4}\b/g, ' ‹date› ')
      .replace(new RegExp(`\\b(${MONTHS})\\b`, 'g'), ' ‹month› ')
      .replace(/[₹$]?\s?\d[\d,.]*(\s?(lakh|crore|%|kb|px))?/g, ' # ')
      .replace(/[^\p{L}\p{N}‹›#]+/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return t;
  };
}

function loadScopes() {
  const scopes = [];
  for (const file of htmlFiles(OUT)) {
    const root = parse(fs.readFileSync(file, 'utf8'));
    for (const el of root.querySelectorAll('[data-unique-scope]')) {
      el.querySelectorAll('[data-shared], script, style, svg, template').forEach((n) => n.remove());
      const names = (el.getAttribute('data-names') || '').split('|');
      const norm = normaliser(names);
      const blocks = [];
      for (const b of el.querySelectorAll(BLOCK_TAGS)) {
        // Use only the block's own text when it wraps other blocks (li > p), to avoid double counting.
        const hasInnerBlock = b.querySelector(BLOCK_TAGS);
        const raw = (hasInnerBlock ? b.childNodes.filter((c) => c.nodeType === 3).map((c) => c.text).join(' ') : b.text)
          .replace(/\s+/g, ' ')
          .trim();
        if (!raw) continue;
        const n = norm(raw);
        if (n) blocks.push({ tag: b.tagName.toLowerCase(), raw, norm: n, words: n.split(' ') });
      }
      scopes.push({ id: el.getAttribute('data-unique-scope'), file: path.relative(OUT, file), blocks });
    }
  }
  return scopes;
}

function shingles(scope) {
  const set = new Map(); // shingle -> raw block
  for (const b of scope.blocks) {
    for (let i = 0; i + SHINGLE <= b.words.length; i++) {
      const key = b.words.slice(i, i + SHINGLE).join(' ');
      if (!set.has(key)) set.set(key, b.raw);
    }
  }
  return set;
}

function sharedRuns(a, bSet) {
  const runs = [];
  for (const blk of a.blocks) {
    let start = -1;
    for (let i = 0; i + SHINGLE <= blk.words.length + 1; i++) {
      const key = i + SHINGLE <= blk.words.length ? blk.words.slice(i, i + SHINGLE).join(' ') : null;
      const hit = key !== null && bSet.has(key);
      if (hit && start < 0) start = i;
      if (!hit && start >= 0) {
        const len = i - 1 - start + SHINGLE;
        if (len >= RUN_MIN_WORDS) runs.push({ words: blk.words.slice(start, start + len).join(' '), raw: blk.raw });
        start = -1;
      }
    }
  }
  return runs;
}

const scopes = loadScopes();
const problems = [];

for (let i = 0; i < scopes.length; i++) {
  for (let j = i + 1; j < scopes.length; j++) {
    const A = scopes[i];
    const B = scopes[j];
    const pair = `${A.id}  ↔  ${B.id}`;

    // R1 + R2: identical normalised blocks
    const bByNorm = new Map(B.blocks.map((b) => [b.norm, b]));
    for (const a of A.blocks) {
      const b = bByNorm.get(a.norm);
      if (!b) continue;
      if (HEADING_TAGS.has(a.tag) && a.words.length >= 2) {
        problems.push({ rule: 'R1 same heading', pair, a: a.raw, b: b.raw });
      } else if (a.words.length >= BLOCK_MIN_WORDS) {
        problems.push({ rule: 'R2 same block', pair, a: a.raw, b: b.raw });
      }
    }

    // R3: long shared runs
    const sa = shingles(A);
    const sb = shingles(B);
    for (const run of sharedRuns(A, sb)) {
      problems.push({ rule: `R3 shared run of ${run.words.split(' ').length} words`, pair, a: run.raw, b: `“${run.words}”` });
    }

    // R4: overall overlap
    let shared = 0;
    for (const k of sa.keys()) if (sb.has(k)) shared++;
    const overlap = shared / Math.max(1, Math.min(sa.size, sb.size));
    const line = `${pair}: ${(overlap * 100).toFixed(1)}% of 8-word sequences shared`;
    console.log(line);
    if (overlap > MAX_OVERLAP) problems.push({ rule: `R4 overlap ${(overlap * 100).toFixed(1)}% > ${MAX_OVERLAP * 100}%`, pair, a: '', b: '' });
  }
}

// One problem per identical text is enough.
const seen = new Set();
const unique = problems.filter((p) => {
  const k = `${p.rule}|${p.pair}|${p.a}`;
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});

console.log(`Uniqueness check: ${scopes.length} scoped pages (${scopes.map((s) => s.id).join(', ')})`);
if (unique.length === 0) {
  console.log('No template text found across pages.');
  process.exit(0);
}
console.log(`\n${unique.length} problem(s):`);
for (const p of unique) {
  console.log(`\n[${p.rule}] ${p.pair}`);
  if (p.a) console.log(`  this page:  ${p.a.slice(0, 220)}`);
  if (p.b) console.log(`  other page: ${p.b.slice(0, 220)}`);
}
console.log('\nRewrite these for each page, or move them to /how-we-check-dates/ and link. See README "Page-worthiness checklist".');
process.exit(WARN_ONLY ? 0 : 1);
