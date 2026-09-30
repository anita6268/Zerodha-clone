import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { FRONTEND_URL } from "../config";

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  // SAFE USER (no crash)
  let user = null;
  const storedUser = localStorage.getItem("dashboard-user");

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = { name: storedUser };
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("dashboard-user");
    // Redirect to Frontend's single Auth page (not dashboard's own login)
    window.location.href = `${FRONTEND_URL}/auth?mode=login`;
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  // OUTSIDE CLICK CLOSE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const linkStyle = {
    textDecoration: "none",
    color: "#111",
    fontSize: "14px",
    fontWeight: "500",
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 40px",
        borderBottom: "1px solid #eee",
        background: "#fff",
      }}
    >
      {/* LOGO */}
      <img src="/logo.png" alt="logo" style={{ width: 40 }} />

      {/* NAV LINKS */}
      <div style={{ display: "flex", gap: 22, flex: 1, marginLeft: 30 }}>
        <Link to="/" style={linkStyle}>Dashboard</Link>
        <Link to="/orders" style={linkStyle}>Orders</Link>
        <Link to="/holdings" style={linkStyle}>Holdings</Link>
        <Link to="/positions" style={linkStyle}>Positions</Link>
        <Link to="/funds" style={linkStyle}>Funds</Link>

        {/* 🔥 AI CHAT ADDED HERE */}
        <Link to="/ai" style={linkStyle}>
          AI Chat
        </Link>

        <Link to="/apps" style={linkStyle}>Apps</Link>
      </div>

      {/* PROFILE */}
      <div style={{ position: "relative" }} ref={dropdownRef}>
        <div
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "25px",
            cursor: "pointer",
            background: "#f5f5f5",
            padding: "6px 10px",
            borderRadius: "20px",
            marginLeft: "30px",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#444",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
            }}
          >
            {getInitials(user?.email || user?.name)}
          </div>

          <span style={{ fontSize: 13 }}>
            {user?.email || user?.name || "User"}
          </span>
        </div>

        {/* DROPDOWN */}
        {isOpen && (
          <div
            style={{
              position: "absolute",
              top: 50,
              right: 0,
              width: 160,
              background: "#fff",
              border: "1px solid #eee",
              borderRadius: 10,
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              zIndex: 9999,
            }}
          >
            <p
              onClick={handleLogout}
              style={{
                margin: 0,
                padding: "12px",
                cursor: "pointer",
                color: "red",
                fontSize: "13px",
              }}
            >
              Logout
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;