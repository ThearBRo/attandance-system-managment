import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { logout } from "../features/auth/authThunk";

const DashboardPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { user, profile } = useSelector((state: RootState) => state.auth);

  console.log(profile);
  return (
    <div>
      <h1>Dashboard Page</h1>

      <p>Email {user?.email}</p>

      <p>Role : {profile?.role}</p>

      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
};

export default DashboardPage;
