import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const loginUser = async () => {
    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      });

      // Save token
      localStorage.setItem("token", res.data.token);

      // Save user info
      localStorage.setItem(
        "dashboard-user",
        JSON.stringify({
          email: email,
          name: email.split("@")[0],
        })
      );

      alert("Login Successful");

window.location.href =
  "https://zerodha-clone-7y4g-roan.vercel.app/dashboard";

    } catch (err) {
      console.log(err);
      alert(err?.response?.data?.error || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "80px auto",
        padding: "30px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        borderRadius: "10px",
      }}
    >
      <h2 className="mb-4">Login</h2>

      {/* EMAIL */}
      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* PASSWORD */}
      <div style={{ position: "relative" }}>
        <input
          type={showPassword ? "text" : "password"}
          className="form-control mb-3"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <span
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: "10px",
            top: "8px",
            cursor: "pointer",
            fontSize: "14px",
            color: "#555",
          }}
        >
          {showPassword ? "Hide" : "Show"}
        </span>
      </div>

      {/* BUTTON */}
      <button
        className="btn btn-primary w-100"
        onClick={loginUser}
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      {/* SIGNUP LINK */}
      <p className="mt-3 text-center">
        Don't have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}

export default Login;