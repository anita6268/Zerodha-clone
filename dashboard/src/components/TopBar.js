import React from "react";
import { useNavigate } from "react-router-dom";
import Menu from "./Menu";

const TopBar = () => {
  const navigate = useNavigate();

  return (
    <div className="topbar-container">
      
      {/* INDICES */}
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{100.2}</p>
          <p className="percent"></p>
        </div>

        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{100.2}</p>
          <p className="percent"></p>
        </div>
      </div>

      {/* MENU ONLY (NO LOGOUT HERE) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <Menu />
      </div>

    </div>
  );
};

export default TopBar;