import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth.js";

export default function PrivateRoutes({ children, role }) {
  const { session } = useAuth();
  const location = useLocation();

  if (!session) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  if (role && session.user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}
