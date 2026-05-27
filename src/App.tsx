import { Route, Routes } from "react-router-dom";
// import UserPost from "./component/UserPost";
// import UserProduct from "./component/Product";
// import UserTodo from "./component/Todo";
// import GamePage from "./pages/GamePage";
// import TodoPage from "./pages/TodoPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./app/store";
import { checkSession } from "./features/auth/authThunk";
import ProtectedRoute from "./component/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import AdminRoute from "./component/AdminRoute";
import ForbiddenPage from "./pages/ForbiddenPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(checkSession());
  }, []);

  return (
    <div>
      <h1>Hello</h1>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/administrator"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />

        <Route path="/forbidden" element={<ForbiddenPage />} />

        {/* <Route path="/posts" element={<UserPost />} />
        <Route path="/products" element={<UserProduct />} />
        <Route path="/todos" element={<UserTodo />} />
        <Route path="/games" element={<GamePage />} />
        <Route path="todoss" element={<TodoPage />} /> */}
      </Routes>
    </div>
  );
};

export default App;
