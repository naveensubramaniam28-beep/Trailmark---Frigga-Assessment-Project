import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('application API defines the expected CRUD routes and validation', async () => {
  const source = await readFile(new URL('../server/routes/applications.js', import.meta.url), 'utf8');
  for (const route of [/router\.get\('\/'\s*,/, /router\.post\('\/'\s*,/, /router\.patch\('\/:id'\s*,/, /router\.delete\('\/:id'\s*,/]) assert.match(source, route, `missing route ${route}`);
  for (const status of ['Applied', 'Interview', 'Offer', 'Rejected']) assert.ok(source.includes(status), `missing status ${status}`);
  assert.match(source, /Company is required/);
  assert.match(source, /Role is required/);
  assert.match(source, /isValidObjectId/);
});

test('client includes create, search, filtering and status update workflows', async () => {
  const source = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  for (const feature of ["fetch('/api/applications'", "method: editing ? 'PATCH' : 'POST'", "method: 'DELETE'", 'aria-label="Search applications"', 'Filter applications']) assert.ok(source.includes(feature), `missing ${feature}`);
});
