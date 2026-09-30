import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { FRONTEND_URL } from "../config";

import Home from "./Home";

/**
 * AuthBridge — Single point of authentication between Frontend and Dashboard.
 *
 * Flow:
 * 1. Frontend Auth.js logs in → backend returns JWT → stored in Frontend localStorage
 * 2. Frontend DashboardBridge redirects to:
 *    DASHBOARD_URL?token=JWT&user=USER_DATA&returnTo=FRONTEND_AUTH_URL
 * 3. AuthBridge reads `token` from URL → stores in Dashboard localStorage
 * 4. AuthBridge immediately cleans the URL (no JWT left in address bar)
 * 5. AuthBridge renders Home (dashboard)
 *
 * If user lands directly on dashboard without a token:
 * → Redirect to Frontend Auth page (the single login UI)
 */
const AuthBridge = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);

    // 1. Check for one-time token handoff from frontend
    const token = searchParams.get("token");
    const user = searchParams.get("user");

    if (token) {
      // Store token in Dashboard's localStorage (separate origin from frontend)
      localStorage.setItem("token", token);
      if (user) {
        localStorage.setItem("dashboard-user", user);
      }

      // Immediately clean URL — remove all query params (no JWT left in URL)
      const cleanPath = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanPath);

      navigate("/", { replace: true });
      setAuthorized(true);
      return;
    }

    // 2. Check if already authenticated (token in localStorage)
    if (localStorage.getItem("token")) {
      // Clean any stale query params
      if (window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
      }
      setAuthorized(true);
      return;
    }

    // 3. No token — redirect to Frontend's single Auth page
    const returnTo = searchParams.get("returnTo");
    const redirectUrl = returnTo || `${FRONTEND_URL}/auth?mode=login`;
    window.location.href = redirectUrl;
  }, [location, navigate]);

  if (!authorized) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Redirecting to Login...</h2>
      </div>
    );
  }

  return <Home />;
};

export default AuthBridge;