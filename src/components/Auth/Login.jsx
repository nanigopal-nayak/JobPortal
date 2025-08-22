import { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import "./Login.css";

export default function Login() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="auth-container">
      <div className="auth-tabs">
        <button
          className={activeTab === "login" ? "active" : ""}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className={activeTab === "signup" ? "active" : ""}
          onClick={() => setActiveTab("signup")}
        >
          Sign Up
        </button>
      </div>

      {activeTab === "login" && (
        <form className="auth-form">
          <h2 className="form-title">Welcome Back 👋</h2>
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input type="email" placeholder="Email" required />
          </div>
          <div className="input-group">
            <FaLock className="input-icon" />
            <input type="password" placeholder="Password" required />
          </div>
          <button type="submit">Login</button>
        </form>
      )}

      {activeTab === "signup" && (
        <form className="auth-form">
          <h2 className="form-title">Create Account 🆕</h2>
          <div className="input-group">
            <FaUser className="input-icon" />
            <input type="text" placeholder="Full Name" required />
          </div>
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input type="email" placeholder="Email" required />
          </div>
          <div className="input-group">
            <FaLock className="input-icon" />
            <input type="password" placeholder="Password" required />
          </div>
          <button type="submit">Sign Up</button>
        </form>
      )}
    </div>
  );
}
