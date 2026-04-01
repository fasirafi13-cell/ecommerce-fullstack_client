import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button onClick={() => nav("/landing")}>Login</button>
      </div>
    </div>
  );
}