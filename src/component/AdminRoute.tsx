import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import Loading from "../pages/Loading";

const AdminRoute = ({ children }: any) => {
  const { user, profile, loading, initialized } = useSelector(
    (state: RootState) => state.auth,
  );

  if (!initialized || loading) {
    return <Loading />;
  }
  if (!user || !profile) {
    return <Navigate to="/login" />;
  }

  if (profile?.role !== "admin") {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
};

export default AdminRoute;
