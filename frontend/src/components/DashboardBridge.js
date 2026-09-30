import React, { useEffect } from "react";

const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "https://zerodha-clone-7y4g-roan.vercel.app";

function DashboardBridge() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("token");
    const user = localStorage.getItem("dashboard-user");

    if (!token) {
      // No token — go back to frontend auth
      window.location.href = "/auth?mode=login";
      return;
    }

    // Build dashboard URL with one-time token handoff
    const url = new URL(DASHBOARD_URL);
    url.searchParams.set("token", token);
    if (user) url.searchParams.set("user", user);
    // Pass return URL so dashboard knows where to redirect unauthenticated users
    url.searchParams.set("returnTo", `${window.location.origin}/auth?mode=login`);

    window.location.href = url.toString();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Redirecting to Dashboard</h2>
    </div>
  );
}

export default DashboardBridge;
