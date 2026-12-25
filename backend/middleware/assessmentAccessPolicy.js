/**
 * Assessment child-record ownership policy.
 * Only the child's recorded caregiver or an administrator may access
 * personalized quiz and result data. Experts require a separate assignment
 * model and are intentionally not granted access by role alone.
 */
export function canAccessChildAssessment(user, child) {
  if (!user || !child || !user._id || !child.caregiverId) return false;
  if (user.role === 'admin') return true;
  return user.role === 'caregiver' &&
    user._id.toString() === child.caregiverId.toString();
}
