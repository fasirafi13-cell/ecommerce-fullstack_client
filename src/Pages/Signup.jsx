import "./Signup.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account</h2>

        <input placeholder="Name" />
        <input placeholder="Email" />
        <input placeholder="Phone Number" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button onClick={() => nav("/login")}>Signup</button>

        <p onClick={() => nav("/login")}>
          Already have account? Login
        </p>
      </div>
    </div>
  );
}