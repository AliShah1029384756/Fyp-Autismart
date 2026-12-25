/**
 * Temporary access policy for the caregiver/child route group.
 *
 * Experts remain blocked until expert-to-child assignments are represented
 * and checked at the individual record level. Only the currently supported
 * caregiver and admin roles may pass this router-level gate.
 */
export function restrictChildRouteAccess(req, res, next) {
  const role = req.user?.role;

  if (role === 'caregiver' || role === 'admin') {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: role === 'expert'
      ? 'Expert access to child records is temporarily unavailable until assignment-based authorization is implemented.'
      : 'Access denied for this account role.'
  });
}
