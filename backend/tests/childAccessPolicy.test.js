import test from 'node:test';
import assert from 'node:assert/strict';
import { restrictChildRouteAccess } from '../middleware/childAccessPolicy.js';

function responseRecorder() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

test('caregivers are allowed through to owner-scoped child handlers', () => {
  const res = responseRecorder();
  let nextCalled = false;

  restrictChildRouteAccess({ user: { role: 'caregiver' } }, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(res.statusCode, null);
});

test('admins retain access to existing admin child workflows', () => {
  const res = responseRecorder();
  let nextCalled = false;

  restrictChildRouteAccess({ user: { role: 'admin' } }, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(res.statusCode, null);
});

test('experts are denied until assignment-based authorization exists', () => {
  const res = responseRecorder();
  let nextCalled = false;

  restrictChildRouteAccess({ user: { role: 'expert' } }, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 403);
  assert.equal(res.body.success, false);
  assert.match(res.body.message, /assignment-based authorization/);
});

test('missing or unknown roles fail closed', () => {
  for (const user of [{}, { role: 'unknown' }, undefined]) {
    const res = responseRecorder();
    let nextCalled = false;

    restrictChildRouteAccess({ user }, res, () => {
      nextCalled = true;
    });

    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 403);
  }
});
