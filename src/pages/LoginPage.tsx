import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { loginWithGoogle, registerUser } from "../features/auth/authThunk";
import { useState } from "react";

const LoginPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [email, setEmail] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleNewUser = async () => {
    await dispatch(
      registerUser({
        email,
        password,
        fullName,
      }),
    );
    console.log(email, password, fullName);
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
        placeholder="full name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />
      <br />
      <input
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleNewUser}>register</button>

      <button onClick={() => dispatch(loginWithGoogle())}>
        Login with google
      </button>
    </div>
  );
};

export default LoginPage;
