import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const loginUser = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:4000/auth/login",
        {
          email,
          password,
        }
      );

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

      // Open real dashboard app
      window.location.href = "http://localhost:3001";
    } catch (err) {
      console.log(err);

      alert(
        err?.response?.data?.error ||
          "Login Failed"
      );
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

      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-primary w-100"
        onClick={loginUser}
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="mt-3 text-center">
        Don't have an account?{" "}
        <Link to="/signup">
          Signup
        </Link>
      </p>
    </div>
  );
}

export default Login;