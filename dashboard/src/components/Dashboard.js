import React from "react";
import { Routes, Route } from "react-router-dom";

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
  // Token/auth is now handled by AuthBridge — no need to redirect to /login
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

            {/*  AI INSIDE ANALYTICS */}
            
            <Route path="apps" element={<Apps />} />
            <Route path="apps/:name" element={<AppDetails />} />
          </Routes>
        </div>

      </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;