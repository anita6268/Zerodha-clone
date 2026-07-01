import React, { useEffect } from "react";

const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "https://zerodha-clone-7y4g-roan.vercel.app";

function DashboardBridge() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.location.href = DASHBOARD_URL;
    }
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Redirecting to Dashboard</h2>
      <p>
        Dashboard is hosted in a separate app. You should be redirected automatically.
      </p>
      <p>
        If it does not open, click below:
      </p>

      <a href={DASHBOARD_URL} target="_blank" rel="noreferrer">
        Open Dashboard
      </a>
    </div>
  );
}

export default DashboardBridge;
