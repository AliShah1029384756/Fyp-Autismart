import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { restrictChildRouteAccess } from '../middleware/childAccessPolicy.js';

let server;
let baseUrl;

test.before(async () => {
  const app = express();
  // Simulate the authenticated identity supplied by verifyToken; this test
  // isolates the next middleware boundary and exercises its real HTTP result.
  app.use((req, _res, next) => {
    req.user = { role: req.headers['x-test-role'] };
    next();
  });
  app.use(restrictChildRouteAccess);
  app.get('/child-record', (_req, res) => res.status(200).json({ allowed: true }));
  server = app.listen(0);
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
});

test('expert receives HTTP 403 before the child endpoint executes', async () => {
  const response = await fetch(`${baseUrl}/child-record`, {
    headers: { 'x-test-role': 'expert' }
  });
  const body = await response.json();
  assert.equal(response.status, 403);
  assert.equal(body.success, false);
  assert.match(body.message, /temporarily unavailable/);
});

test('caregiver reaches the protected child endpoint', async () => {
  const response = await fetch(`${baseUrl}/child-record`, {
    headers: { 'x-test-role': 'caregiver' }
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { allowed: true });
});

test('administrator reaches the protected child endpoint', async () => {
  const response = await fetch(`${baseUrl}/child-record`, {
    headers: { 'x-test-role': 'admin' }
  });
  assert.equal(response.status, 200);
});

test('missing or unknown role fails closed with HTTP 403', async () => {
  for (const role of ['', 'unknown']) {
    const response = await fetch(`${baseUrl}/child-record`, {
      headers: role ? { 'x-test-role': role } : {}
    });
    assert.equal(response.status, 403);
  }
});
