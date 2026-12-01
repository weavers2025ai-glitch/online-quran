import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { canAccess } from '../security/rbac.mjs';

const courses = [
  { id: 'qaida-foundations', title: 'Qaida Foundations', level: 'Beginner' },
  { id: 'tajweed-mastery', title: 'Tajweed Mastery', level: 'Intermediate' }
];

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true });
    if (req.method === 'GET' && url.pathname === '/courses') return send(res, 200, { courses });
    if (req.method === 'POST' && url.pathname === '/enrollments') {
      const role = req.headers['x-role'];
      const userId = req.headers['x-user-id'];
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const body = JSON.parse(raw || '{}');
      if (!canAccess({ role, action: 'student:enroll', ownerId: body.guardianId, userId })) {
        return send(res, 403, { error: 'forbidden' });
      }
      if (!body.studentId || !body.courseId || body.guardianConsent !== true) {
        return send(res, 422, { error: 'studentId, courseId and guardianConsent are required' });
      }
      return send(res, 201, { enrollment: { studentId: body.studentId, courseId: body.courseId, status: 'pending_review' } });
    }
    return send(res, 404, { error: 'not_found' });
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  createServer().listen(8787, () => console.log('validation API listening on 8787'));
}
