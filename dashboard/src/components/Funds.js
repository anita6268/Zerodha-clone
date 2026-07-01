import React from "react";

const Funds = () => {
  const [funds, setFunds] = React.useState({
    available: 6043.1,
    used: 3757.3,
    cash: 6043.1,
    opening: 6043.1,
    previous: 3736.4,
    payin: 4064.0,
  });

  const [amount, setAmount] = React.useState("");
const [history, setHistory] = React.useState([]);
  // ================= STATUS CALCULATION =================
  const usagePercent = (funds.used / funds.available) * 100;

  let status = "🟢 Safe";
  if (usagePercent > 70) status = "🟡 Medium Risk";
  if (usagePercent > 90) status = "🔴 High Risk";

  // ================= ACTIONS =================
  const addFunds = () => {
  if (!amount) return;

  const value = Number(amount);

  setFunds((prev) => ({
    ...prev,
    available: prev.available + value,
    cash: prev.cash + value,
    opening: prev.opening + value,
  }));

  setHistory((prev) => [
    {
      type: "Added",
      amount: value,
      time: new Date().toLocaleTimeString(),
    },
    ...prev,
  ]);

  setAmount("");
};

const withdrawFunds = () => {
  if (!amount) return;

  const value = Number(amount);

  if (value > funds.available) {
    alert("Insufficient Balance");
    return;
  }

  setFunds((prev) => ({
    ...prev,
    available: prev.available - value,
    cash: prev.cash - value,
  }));

  setHistory((prev) => [
    {
      type: "Withdraw",
      amount: value,
      time: new Date().toLocaleTimeString(),
    },
    ...prev,
  ]);

  setAmount("");
};

  return (
    <div className="funds-page">

      {/* ================= TOP BAR ================= */}
      <div className="funds-top">
        <p>Instant, zero-cost fund transfers with UPI</p>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button className="btn green" onClick={addFunds}>
          Add Funds
        </button>

        <button className="btn blue" onClick={withdrawFunds}>
          Withdraw
        </button>
      </div>

      {/* ================= STATUS ================= */}
      <div className="status-box">
        <h3>{status}</h3>
        <p>Margin Usage: {usagePercent.toFixed(1)}%</p>
      </div>

      {/* ================= CARDS ================= */}
      <div className="cards">

        <div className="card green">
          <h4>Available Margin</h4>
          <h2>₹ {funds.available.toLocaleString("en-IN")}</h2>
        </div>

        <div className="card red">
          <h4>Used Margin</h4>
          <h2>₹ {funds.used.toLocaleString("en-IN")}</h2>
        </div>

        <div className="card blue">
          <h4>Cash</h4>
          <h2>₹ {funds.cash.toLocaleString("en-IN")}</h2>
        </div>
<div className="card purple">
  <h4>Trading Goal</h4>

  <h2>₹50,000</h2>

  <p>
    {((funds.available / 50000) * 100).toFixed(1)}%
    completed
  </p>
</div>
      </div>

      {/* ================= INSIGHT BOX ================= */}
      <div className="insight-box">
        <h4>🧠 Smart Insight</h4>
        {usagePercent > 70 ? (
          <p>⚠️ High margin usage. Avoid new risky trades.</p>
        ) : (
          <p>✅ Your funds are healthy. You can trade safely.</p>
        )}
      </div>
<div className="insight-box">
  <h4>🤖 AI Fund Advisor</h4>

  {funds.available < 5000 ? (
    <p>Low funds detected. Avoid opening large positions.</p>
  ) : funds.available < 15000 ? (
    <p>Funds are moderate. Trade with proper risk management.</p>
  ) : (
    <p>Strong capital available for diversified trading.</p>
  )}
</div>
      {/* ================= TABLE ================= */}
      <div className="table">

        <div className="row">
          <span>Opening Balance</span>
          <span>₹ {funds.opening.toLocaleString("en-IN")}</span>
        </div>

        <div className="row">
          <span>Previous Balance</span>
          <span>₹ {funds.previous.toLocaleString("en-IN")}</span>
        </div>

        <div className="row">
          <span>Payin</span>
          <span>₹ {funds.payin.toLocaleString("en-IN")}</span>
        </div>

        <div className="row">
          <span>SPAN</span>
          <span>0.00</span>
        </div>

        <div className="row">
          <span>Delivery Margin</span>
          <span>0.00</span>
        </div>

        <div className="row">
          <span>Exposure</span>
          <span>0.00</span>
        </div>

        <div className="row">
          <span>Options Premium</span>
          <span>0.00</span>
        </div>
<div className="insight-box">
  <h4>📜 Recent Transactions</h4>

  {history.length === 0 ? (
    <p>No transactions yet</p>
  ) : (
    history.map((item, index) => (
      <p key={index}>
        {item.type} ₹{item.amount} • {item.time}
      </p>
    ))
  )}
</div>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="commodity">
  <h3>Commodity Trading</h3>

  <p>
    Gold, Silver, Crude Oil and Natural Gas trading
    is currently disabled.
  </p>

  <button
    className="btn blue"
    onClick={() =>
      alert("Commodity account request submitted")
    }
  >
    Open Commodity Account
  </button>
</div>

    </div>
  );
};

export default Funds;