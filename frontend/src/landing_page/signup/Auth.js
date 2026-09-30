import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { API_URL } from "../config";

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Determine mode from URL query param (?mode=login or ?mode=signup)
  const mode = searchParams.get("mode") === "login" ? "login" : "signup";

  // Clear password and reset toggle when switching modes
  useEffect(() => {
    setPassword("");
    setShowPassword(false);
  }, [mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    if (mode === "signup") {
      try {
        setLoading(true);
        const res = await axios.post(`${API_URL}/auth/register`, {
          email,
          password,
        });
        alert(res.data.message);
        navigate("/auth?mode=login");
      } catch (err) {
        console.log(err);
        alert(err?.response?.data?.error || "Signup Failed");
      } finally {
        setLoading(false);
      }
    } else {
      try {
        setLoading(true);
        const res = await axios.post(`${API_URL}/auth/login`, {
          email,
          password,
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem(
          "dashboard-user",
          JSON.stringify({
            email: email,
            name: email.split("@")[0],
          })
        );

        alert("Login Successful");
        navigate("/dashboard");
      } catch (err) {
        console.log(err);
        alert(err?.response?.data?.error || "Login Failed");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #387ed1 0%, #2962ff 50%, #00c6ff 100%)",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          background: "#fff",
          padding: "45px",
          borderRadius: "24px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <h1
            style={{
              color: "#387ed1",
              fontWeight: "800",
              marginBottom: "8px",
              letterSpacing: "1px",
            }}
          >
            ZERODHA
          </h1>

          <h3
            style={{
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            {mode === "login" ? "Welcome Back 👋" : "Create Your Account"}
          </h3>

          <p
            style={{
              color: "#666",
              margin: 0,
            }}
          >
            {mode === "login"
              ? "Login to access your dashboard"
              : "Create an account to get started"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#333",
              }}
            >
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                height: "58px",
                borderRadius: "12px",
                border: "1px solid #d6dce5",
                padding: "0 16px",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: "30px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#333",
              }}
            >
              Password
            </label>

            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  height: "58px",
                  borderRadius: "12px",
                  border: "1px solid #d6dce5",
                  padding: "0 90px 0 16px",
                  fontSize: "15px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  border: "none",
                  background: "transparent",
                  color: "#387ed1",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              height: "58px",
              background: loading ? "#93c5fd" : "#387ed1",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading
              ? mode === "signup"
                ? "Creating..."
                : "Logging in..."
              : mode === "signup"
              ? "Create Account"
              : "Login to Dashboard"}
          </button>

          {/* Mode Switch Link */}
          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              color: "#666",
              fontSize: "14px",
            }}
          >
            {mode === "login" ? (
              <>
                Don't have an account?{" "}
                <Link
                  to="/auth?mode=signup"
                  style={{
                    color: "#387ed1",
                    fontWeight: "600",
                    textDecoration: "none",
                  }}
                >
                  Signup
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  to="/auth?mode=login"
                  style={{
                    color: "#387ed1",
                    fontWeight: "600",
                    textDecoration: "none",
                  }}
                >
                  Login
                </Link>
              </>
            )}
          </p>

          {/* Footer */}
          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              color: "#888",
              fontSize: "14px",
            }}
          >
            Educational Trading Dashboard Project
          </p>
        </form>
      </div>
    </div>
  );
};

export default Auth;
