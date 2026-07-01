import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const AppDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  const appName = name
    ?.replaceAll("-", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

 const renderAppContent = () => {
  switch (name) {
    case "option-chain":
      return (
        <div style={sectionCard}>
          <h3>📈 Option Chain</h3>
          <table style={{ width: "100%" }}>
            <tbody>
              <tr>
                <td>25000</td>
                <td>Call OI: 12500</td>
                <td>Put OI: 9800</td>
              </tr>
              <tr>
                <td>25100</td>
                <td>Call OI: 14200</td>
                <td>Put OI: 11000</td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    case "heat-map":
      return (
        <div style={heatGrid}>
          <div style={{ ...heatCard, background: "#4caf50" }}>RELIANCE +2.4%</div>
          <div style={{ ...heatCard, background: "#388e3c" }}>TCS +3.1%</div>
          <div style={{ ...heatCard, background: "#e53935" }}>HDFC -1.8%</div>
          <div style={{ ...heatCard, background: "#d32f2f" }}>ICICI -0.9%</div>
        </div>
      );

    case "portfolio-tracker":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h2>₹1,45,000</h2>
            <p>Portfolio Value</p>
          </div>
          <div style={statsCard}>
            <h2 style={{ color: "green" }}>+₹25,000</h2>
            <p>Total Profit</p>
          </div>
          <div style={statsCard}>
            <h2>12</h2>
            <p>Holdings</p>
          </div>
        </div>
      );

    case "watchlist-manager":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h3>⭐ Watchlist</h3>
            <p>RELIANCE</p>
            <p>TCS</p>
            <p>INFY</p>
            <p>HDFC BANK</p>
          </div>
        </div>
      );

    case "market-scanner":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h3>🚀 Top Gainers</h3>
            <p>TATA MOTORS +5.2%</p>
            <p>RELIANCE +3.1%</p>
          </div>

          <div style={statsCard}>
            <h3>📉 Top Losers</h3>
            <p>WIPRO -2.4%</p>
            <p>TECHM -1.8%</p>
          </div>
        </div>
      );

    case "news-feed":
      return (
        <div style={sectionCard}>
          <h3>📰 Market News</h3>
          <p>• NIFTY hits fresh all-time high</p>
          <p>• RBI policy meeting next week</p>
          <p>• FIIs continue buying Indian equities</p>
        </div>
      );

    case "price-alerts":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h3>🔔 Active Alerts</h3>
            <p>NIFTY above 25,000</p>
            <p>RELIANCE above ₹3000</p>
          </div>
        </div>
      );

  case "pnl-analyzer":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h2 style={{ color: "green" }}>+₹18,540</h2>
            <p>Total Profit</p>
          </div>

          <div style={statsCard}>
            <h2>74%</h2>
            <p>Winning Trades</p>
          </div>
        </div>
      );

    case "ipo-tracker":
      return (
        <div style={sectionCard}>
          <h3>🏦 Upcoming IPOs</h3>
          <p>Tata Capital</p>
            <p>Infosys Fintech</p>
          <p>Boat</p>
        </div>
      );

    case "ai-stock-predictor":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h3>🤖 AI Prediction</h3>
            <p>RELIANCE → Bullish</p>
          </div>

          <div style={statsCard}>
            <h3>🎯 Confidence</h3>
            <h2>92%</h2>
          </div>
        </div>
      );

    case "crypto-tracker":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>₿ BTC ₹92,50,000</div>
          <div style={statsCard}>Ξ ETH ₹2,80,000</div>
          <div style={statsCard}>◎ SOL ₹14,500</div>
        </div>
      );

    case "dividend-tracker":
      return (
        <div style={statsGrid}>
          <div style={statsCard}>
            <h3>💰 Upcoming Dividends</h3>
            <p>TCS ₹28/share</p>
            <p>INFY ₹18/share</p>
          </div>

          <div style={statsCard}>
            <h2>₹12,450</h2>
            <p>Annual Dividend Income</p>
          </div>
        </div>
      );

    default:
      return (
        <div style={sectionCard}>
          <h3>{appName}</h3>
          <p>Dashboard Loaded Successfully</p>
        </div>
      );
  }
};

  return (
    <div
      style={{
        padding: "30px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <button
        onClick={() => navigate("/apps")}
        style={{
          padding: "10px 18px",
          border: "none",
          borderRadius: "8px",
          background: "#1976d2",
          color: "#fff",
          cursor: "pointer",
          marginBottom: "20px",
          fontWeight: "600",
        }}
      >
        ← Back to Apps
      </button>

      <div style={headerCard}>
        <h1>{appName}</h1>
        <p style={{ color: "#666" }}>
          Trading Dashboard & Analytics
        </p>
      </div>

      {renderAppContent()}
    </div>
  );
};

const headerCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "20px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const sectionCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px",
};

const statsCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
};

const heatGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: "20px",
};

const heatCard = {
  padding: "40px",
  color: "#fff",
  borderRadius: "12px",
  fontWeight: "700",
  textAlign: "center",
};

const th = {
  textAlign: "left",
  padding: "10px",
  borderBottom: "1px solid #eee",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #eee",
};

export default AppDetails;