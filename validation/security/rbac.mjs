export function canAccess({ role, action, ownerId, userId, assignedTeacherId }) {
  if (role === 'super_admin' || role === 'admin') return true;
  if (role === 'parent') return action.startsWith('student:') && ownerId === userId;
  if (role === 'teacher') return action.startsWith('progress:') && assignedTeacherId === userId;
  if (role === 'student') return action === 'student:read:self' && ownerId === userId;
  return false;
}
