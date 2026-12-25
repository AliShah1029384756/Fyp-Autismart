import test from 'node:test';
import assert from 'node:assert/strict';
import { canAccessChildAssessment } from '../middleware/assessmentAccessPolicy.js';

const caregiver = { _id: 'caregiver-1', role: 'caregiver' };
const ownedChild = { _id: 'child-1', caregiverId: 'caregiver-1' };
const otherChild = { _id: 'child-2', caregiverId: 'caregiver-2' };

test('owning caregiver can access personalized assessment data', () => {
  assert.equal(canAccessChildAssessment(caregiver, ownedChild), true);
});

test('caregiver cannot access another caregiver child assessment data', () => {
  assert.equal(canAccessChildAssessment(caregiver, otherChild), false);
});

test('administrator can access child assessment data', () => {
  assert.equal(canAccessChildAssessment({ _id: 'admin-1', role: 'admin' }, ownedChild), true);
});

test('expert is not granted access merely by role', () => {
  assert.equal(canAccessChildAssessment({ _id: 'expert-1', role: 'expert' }, ownedChild), false);
});

test('missing identity or child ownership fails closed', () => {
  assert.equal(canAccessChildAssessment(null, ownedChild), false);
  assert.equal(canAccessChildAssessment(caregiver, null), false);
  assert.equal(canAccessChildAssessment(caregiver, { _id: 'child-3' }), false);
});
