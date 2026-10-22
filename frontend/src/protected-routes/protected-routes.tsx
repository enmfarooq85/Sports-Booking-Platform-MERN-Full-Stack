import { useCurrentUser } from "@/api/queries/auth";
import { Navigate, Outlet } from "react-router-dom";
import LoaderComp from "../components/loader";

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { data: user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <LoaderComp />;
  }

  // Not logged in
  if (!user?.data) {
    return <Navigate to="/login" replace />;
  }

  const currentUser = user.data;

  // Wrong role
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }

  // Email/account not verified
  if (!currentUser.isVerified) {
    return <Navigate to="/access-denied" replace />;
  }

  // User doesn't have access
  if (!currentUser.hasAccess) {
    return <Navigate to="/access-denied" replace />;
  }

  return <Outlet />;
}
