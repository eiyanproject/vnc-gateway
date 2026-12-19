'use strict';

// The refused-access alert (docs/alerts/vncgw-refused-access.yml) searches for
// log messages and kinds by name. If the code renames one, the alert goes
// silently blind; this keeps the two in step.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', '..');
const rule = fs.readFileSync(path.join(root, 'docs', 'alerts', 'vncgw-refused-access.yml'), 'utf8');
const expr = rule.split('expr:')[1].split('for:')[0];
const code = ['index.js', 'guard.js', 'access.js']
  .map((f) => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n');

test('every message the alert names is logged by the code', () => {
  const msgs = [...expr.matchAll(/msg:"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(msgs.length >= 4);
  for (const m of msgs) assert.ok(code.includes(`'${m}'`), `no log line "${m}" in src/`);
});

test('every kind the alert names exists in the code', () => {
  const list = expr.match(/kind:in\(([^)]*)\)/)[1];
  const kinds = [...list.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(kinds.length >= 3);
  for (const k of kinds) assert.ok(code.includes(`'${k}'`), `no kind '${k}' in src/`);
});

test('the alert carries no per-user or per-path grouping', () => {
  assert.ok(!/\bby\s*\(/.test(expr));
  assert.ok(!/\b(user|sid|token|password)\b/i.test(expr));
});

test('host_rejected (scanner noise) is not counted', () => {
  assert.ok(!expr.includes('host_rejected'));
});
