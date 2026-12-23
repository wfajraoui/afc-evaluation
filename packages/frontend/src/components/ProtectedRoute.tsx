import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getAuthToken } from '@/services/api';

const ProtectedRoute = () => {
  const location = useLocation();
  const token = getAuthToken();

  if (!token) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
