// Shrinks a generated stylesheet by merging rules that have the same body
// into one rule with a selector list, without changing what any element gets.
//
// A later rule only joins an earlier one when no rule between them sets a
// property from the same family (background, border, mask, ...): then moving
// it up cannot change which declaration wins. Rules never move across a
// comment (the generators use comments as section headings) or an at-rule.
//
// usage: node tools/merge-css.mjs <file.css> [more.css ...]   (rewrites in place)
//        node tools/merge-css.mjs --check <before.css> <after.css>
import fs from 'node:fs';

// Top-level items: comments, at-rules (kept whole) and style rules.
export function parseTop(css) {
  const items = [];
  let i = 0;
  const n = css.length;
  while (i < n) {
    while (i < n && /\s/.test(css[i])) i++;
    if (i >= n) break;
    if (css.startsWith('/*', i)) {
      const end = css.indexOf('*/', i + 2);
      if (end < 0) throw new Error('unclosed comment');
      items.push({ kind: 'comment', text: css.slice(i, end + 2) });
      i = end + 2;
      continue;
    }
    // prelude up to the block's "{", skipping strings and parentheses
    let j = i, depth = 0, quote = null;
    for (; j < n; j++) {
      const c = css[j];
      if (quote) { if (c === '\\') j++; else if (c === quote) quote = null; continue; }
      if (c === '"' || c === "'") quote = c;
      else if (c === '(') depth++;
      else if (c === ')') depth--;
      else if (c === '{' && depth === 0) break;
      else if (c === ';' && depth === 0 && css[i] === '@') break;
    }
    const prelude = css.slice(i, j).trim();
    if (css[j] === ';') { items.push({ kind: 'at', text: css.slice(i, j + 1) }); i = j + 1; continue; }
    // block up to the matching "}"
    let k = j + 1, level = 1;
    quote = null;
    for (; k < n && level > 0; k++) {
      const c = css[k];
      if (quote) { if (c === '\\') k++; else if (c === quote) quote = null; continue; }
      if (c === '"' || c === "'") quote = c;
      else if (c === '/' && css[k + 1] === '*') { k = css.indexOf('*/', k + 2) + 1; }
      else if (c === '{') level++;
      else if (c === '}') level--;
    }
    if (level !== 0) throw new Error('unbalanced block near: ' + prelude.slice(0, 80));
    const body = css.slice(j + 1, k - 1);
    if (prelude.startsWith('@')) items.push({ kind: 'at', text: css.slice(i, k) });
    else items.push({ kind: 'rule', sel: prelude, body });
    i = k;
  }
  return items;
}

// Declarations of a body, split on ";" outside strings and parentheses.
export function decls(body) {
  body = body.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = [];
  let cur = '', depth = 0, quote = null;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (quote) { cur += c; if (c === '\\') { cur += body[++i]; } else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(') depth++;
    else if (c === ')') depth--;
    if (c === ';' && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.map((d) => {
    const at = d.indexOf(':');
    return { prop: d.slice(0, at).trim().toLowerCase(), value: d.slice(at + 1).trim() };
  });
}

// Properties that can override each other share a family: the name without a
// vendor prefix, up to its first dash (background-color -> background).
const family = (prop) => (prop.startsWith('--') ? prop : prop.replace(/^-(webkit|moz|ms|o)-/, '').split('-')[0]);

// Splits "a, b:is(c, d)" on top-level commas.
export function splitSelectors(sel) {
  const out = [];
  let cur = '', depth = 0, quote = null;
  for (const c of sel) {
    if (quote) { cur += c; if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    if (c === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export function merge(css) {
  const items = parseTop(css);
  const out = [];
  let section = []; // indices into out of the rules since the last comment / at-rule
  for (const it of items) {
    if (it.kind !== 'rule') { out.push(it); section = []; continue; }
    // One invalid selector drops a whole selector list, so selectors that an
    // older browser might reject stay in rules of their own.
    const risky = /::-|:has\(|:is\(|:where\(|:not\([^)]*[ >+~,]/.test(it.sel);
    const key = risky ? `#${out.length}` : decls(it.body).map((d) => `${d.prop}:${d.value}`).join(';');
    const fams = new Set(decls(it.body).map((d) => family(d.prop)));
    let target = -1;
    // walk back through this section; stop at the first rule that touches the same families
    for (let s = section.length - 1; s >= 0; s--) {
      const r = out[section[s]];
      if (r.key === key) { target = section[s]; break; }
      if ([...r.fams].some((f) => fams.has(f))) break;
    }
    if (target >= 0) {
      const t = out[target];
      t.sels.push(...splitSelectors(it.sel));
    } else {
      out.push({ kind: 'rule', sels: splitSelectors(it.sel), body: it.body, key, fams });
      section.push(out.length - 1);
    }
  }
  return out
    .map((it) => {
      if (it.kind !== 'rule') return it.text;
      // the first rule's body as written (merged rules have the same declarations)
      return `${it.sels.join(',\n')} {${it.body}}`;
    })
    .join('\n') + '\n';
}

// For every property family, the ordered list of (selector, declaration)
// pairs. Two stylesheets with equal lists give every element the same values.
export function cascadeKey(css) {
  const byFam = new Map();
  const other = [];
  for (const it of parseTop(css)) {
    if (it.kind === 'comment') continue;
    if (it.kind === 'at') { other.push(it.text.replace(/\s+/g, ' ')); continue; }
    const ds = decls(it.body);
    for (const f of new Set(ds.map((d) => family(d.prop)))) {
      const mine = ds.filter((d) => family(d.prop) === f).map((d) => `${d.prop}:${d.value}`).join(';');
      if (!byFam.has(f)) byFam.set(f, []);
      // selectors of one rule share a position: sort them inside it
      byFam.get(f).push(splitSelectors(it.sel).sort().map((s) => `${s} {${mine}}`).join('|'));
    }
  }
  // a merged rule lists selectors that used to be separate rules next to each
  // other in the family order: flatten to single selectors, keeping order
  const flat = new Map([...byFam].map(([f, l]) => [f, l.flatMap((x) => x.split('|'))]));
  return { flat, other };
}

function check(a, b) {
  const A = cascadeKey(fs.readFileSync(a, 'utf8'));
  const B = cascadeKey(fs.readFileSync(b, 'utf8'));
  let ok = JSON.stringify(A.other) === JSON.stringify(B.other);
  if (!ok) console.log('at-rules differ');
  const fams = new Set([...A.flat.keys(), ...B.flat.keys()]);
  for (const f of fams) {
    const x = A.flat.get(f) ?? [], y = B.flat.get(f) ?? [];
    // order matters only between selectors; equal multisets in the same
    // relative order of distinct entries means nothing can win differently
    if (JSON.stringify(x) !== JSON.stringify(y)) {
      const sx = [...x].sort(), sy = [...y].sort();
      if (JSON.stringify(sx) !== JSON.stringify(sy)) { ok = false; console.log('family', f, 'has different declarations'); continue; }
      if (!sameRelativeOrder(x, y)) { ok = false; console.log('family', f, 'changed order'); }
    }
  }
  console.log(ok ? 'cascade identical' : 'CASCADE CHANGED');
  process.exitCode = ok ? 0 : 1;
}

// Inside a merged rule the selectors sit together, so entries that were apart
// can now be adjacent; what must hold is that any two entries with different
// declarations keep their relative order.
function sameRelativeOrder(x, y) {
  const body = (e) => e.slice(e.indexOf('{'));
  const pos = new Map();
  y.forEach((e, i) => { if (!pos.has(e)) pos.set(e, []); pos.get(e).push(i); });
  const used = new Map();
  const mapped = x.map((e) => { const k = used.get(e) ?? 0; used.set(e, k + 1); return pos.get(e)[k]; });
  for (let i = 0; i < x.length; i++)
    for (let j = i + 1; j < x.length; j++)
      if (body(x[i]) !== body(x[j]) && mapped[i] > mapped[j]) return false;
  return true;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const args = process.argv.slice(2);
  if (args[0] === '--check') check(args[1], args[2]);
  else for (const f of args) {
    const before = fs.readFileSync(f, 'utf8');
    const after = merge(before);
    fs.writeFileSync(f, after);
    console.log(`${f}: ${(before.length / 1024).toFixed(0)} KiB -> ${(after.length / 1024).toFixed(0)} KiB`);
  }
}
