import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { loginUser } from "../features/auth/authThunk";
import { useState } from "react";

const RegisterPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleNewUser = async () => {
    await dispatch(
      loginUser({
        email,
        password,
      }),
    );
    console.log(email, password);
  };

  return (
    <div>
      <h1>Register Page</h1>

      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleNewUser}>Login</button>
    </div>
  );
};

export default RegisterPage;
