import assert from 'node:assert/strict';
import { createServer } from './server.mjs';
import { canAccess } from '../security/rbac.mjs';

assert.equal(canAccess({ role: 'parent', action: 'student:read', ownerId: 'g1', userId: 'g1' }), true);
assert.equal(canAccess({ role: 'parent', action: 'student:read', ownerId: 'g2', userId: 'g1' }), false);
assert.equal(canAccess({ role: 'teacher', action: 'progress:write', assignedTeacherId: 't1', userId: 't1' }), true);
assert.equal(canAccess({ role: 'student', action: 'progress:write', ownerId: 's1', userId: 's1' }), false);

const server = createServer();
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://127.0.0.1:${server.address().port}`;
try {
  const health = await fetch(`${base}/health`).then((r) => r.json());
  assert.equal(health.ok, true);
  const courses = await fetch(`${base}/courses`).then((r) => r.json());
  assert.equal(courses.courses.length, 2);
  const denied = await fetch(`${base}/enrollments`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-role': 'parent', 'x-user-id': 'g1' }, body: JSON.stringify({ studentId: 's1', courseId: 'qaida-foundations', guardianId: 'g2', guardianConsent: true }) });
  assert.equal(denied.status, 403);
  const invalid = await fetch(`${base}/enrollments`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-role': 'parent', 'x-user-id': 'g1' }, body: JSON.stringify({ studentId: 's1', courseId: 'qaida-foundations', guardianId: 'g1', guardianConsent: false }) });
  assert.equal(invalid.status, 422);
  const created = await fetch(`${base}/enrollments`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-role': 'parent', 'x-user-id': 'g1' }, body: JSON.stringify({ studentId: 's1', courseId: 'qaida-foundations', guardianId: 'g1', guardianConsent: true }) });
  assert.equal(created.status, 201);
  console.log('API and RBAC validation passed');
} finally {
  server.close();
}
