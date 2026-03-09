import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../security/authContext";

function ProtectedRoutes() {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" />;
  }
  return <Outlet />;
}

export default ProtectedRoutes;