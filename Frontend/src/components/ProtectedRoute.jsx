import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Wraps private routes.
 * - If not logged in → redirects to /login (preserving the intended URL).
 * - If `requiredRole` is provided and the user's role doesn't match → redirects to /.
 *
 * Usage:
 *   <ProtectedRoute>...</ProtectedRoute>                      // any logged-in user
 *   <ProtectedRoute requiredRole="admin">...</ProtectedRoute>  // admin only
 */
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    // Logged in but wrong role — send home
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
