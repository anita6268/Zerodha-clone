import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "../config";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const registerUser = async () => {
    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/auth/register`, {
        email,
        password,
      });

      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      console.log(err);
      alert(err?.response?.data?.error || "Signup Failed");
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
      <h2 className="mb-4">Create Account</h2>

      {/* EMAIL */}
      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* PASSWORD + SHOW/HIDE */}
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
        className="btn btn-success w-100"
        onClick={registerUser}
        disabled={loading}
      >
        {loading ? "Creating..." : "Create Account"}
      </button>

      {/* LOGIN LINK */}
      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Signup;