import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";

import Apps from "./Apps";
import AppDetails from "./AppDetails";
import AIChat from "./AiChat";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";

import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      setAuthorized(true);
    }
  }, [navigate]);

  if (!authorized) {
    return <h3 style={{ padding: "30px" }}>Loading...</h3>;
  }

  return (
    <GeneralContextProvider>
      <div className="dashboard-container">
        
        {/* LEFT WATCHLIST */}
        <WatchList />

        {/* RIGHT CONTENT */}
        <div className="content">
          <Routes>
            <Route index element={<Summary />} />
            <Route path="orders" element={<Orders />} />
            <Route path="holdings" element={<Holdings />} />
            <Route path="positions" element={<Positions />} />
            
            <Route path="funds" element={<Funds />} />
            <Route path="ai" element={<AIChat />} />

            {/* 🔥 AI INSIDE ANALYTICS */}
            
            <Route path="apps" element={<Apps />} />
            <Route path="apps/:name" element={<AppDetails />} />
          </Routes>
        </div>

      </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;