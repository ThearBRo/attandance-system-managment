import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import Loading from "../pages/Loading";

const ProtectedRoute = ({ children }: any) => {
  const { user, loading, initialized } = useSelector(
    (state: RootState) => state.auth,
  );

  if (!initialized || loading) {
    return <Loading />;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
