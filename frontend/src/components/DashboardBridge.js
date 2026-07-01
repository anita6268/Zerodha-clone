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
      
    </div>
  );
}

export default DashboardBridge;
