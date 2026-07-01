import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Apps = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const apps = [
    {
      title: "Market Scanner",
      desc: "Scan top gainers, losers, volume movers",
      icon: "📊",
      category: "trading",
    },
    {
      title: "Option Chain",
      desc: "Live option chain data & analysis",
      icon: "📈",
      category: "trading",
    },
    {
      title: "Heat Map",
      desc: "Visual market performance view",
      icon: "🔥",
      category: "trading",
    },
    {
      title: "Portfolio Tracker",
      desc: "Track your investments in real time",
      icon: "💼",
      category: "portfolio",
    },
    {
      title: "Watchlist Manager",
      desc: "Manage your favorite stocks",
      icon: "⭐",
      category: "portfolio",
    },
    {
      title: "News Feed",
      desc: "Latest stock market news",
      icon: "📰",
      category: "news",
    },
    {
      title: "Price Alerts",
      desc: "Get instant stock alerts",
      icon: "🔔",
      category: "tools",
    },
    {
      title: "P&L Analyzer",
      desc: "Analyze profit and loss",
      icon: "📉",
      category: "portfolio",
    },
    {
      title: "IPO Tracker",
      desc: "Track upcoming IPOs",
      icon: "🏦",
      category: "trading",
    },
    {
      title: "AI Stock Predictor",
      desc: "AI-based stock insights",
      icon: "🤖",
      category: "tools",
    },
    {
      title: "Crypto Tracker",
      desc: "Live crypto prices",
      icon: "₿",
      category: "trading",
    },
    {
      title: "Dividend Tracker",
      desc: "Track dividend payouts",
      icon: "💰",
      category: "portfolio",
    },
  ];

  // FILTER
  const filteredApps = apps.filter((app) => {
    const matchSearch = app.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchTab = activeTab === "all" || app.category === activeTab;

    return matchSearch && matchTab;
  });

  return (
    <div style={container}>
      <h2 style={{ marginBottom: "15px" }}>Apps</h2>

      {/* SEARCH */}
      <input
        placeholder="Search apps..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      {/* TABS */}
      <div style={{ display: "flex", gap: "10px", margin: "15px 0" }}>
        {["all", "trading", "portfolio", "news", "tools"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...tabStyle,
              background: activeTab === tab ? "#1976d2" : "#fff",
              color: activeTab === tab ? "#fff" : "#111",
            }}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CARDS */}
      <div style={gridStyle}>
        {filteredApps.map((app, index) => (
          <div key={index} style={cardStyle}>
            <div style={{ fontSize: "32px" }}>{app.icon}</div>

            <h3 style={{ margin: "10px 0 5px" }}>{app.title}</h3>

            <p style={{ fontSize: "13px", color: "#666" }}>
              {app.desc}
            </p>

            {/* OPEN BUTTON WORKING */}
            <button
              style={btnStyle}
              onClick={() =>
                navigate(
                  `/apps/${app.title
                    .toLowerCase()
                    .replaceAll(" ", "-")}`
                )
              }
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const container = {
  padding: "25px",
  background: "#f8f9fa",
  minHeight: "100vh",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  background: "#fff",
  border: "1px solid #eee",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  transition: "0.2s",
  cursor: "pointer",
};

const btnStyle = {
  marginTop: "10px",
  padding: "8px 12px",
  border: "none",
  borderRadius: "6px",
  background: "#1976d2",
  color: "#fff",
  cursor: "pointer",
};

const searchStyle = {
  padding: "10px",
  width: "100%",
  maxWidth: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const tabStyle = {
  padding: "8px 12px",
  borderRadius: "20px",
  border: "1px solid #ddd",
  cursor: "pointer",
  fontSize: "12px",
};

export default Apps;