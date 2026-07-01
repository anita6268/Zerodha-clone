import React from "react";
import { useParams, Link } from "react-router-dom";

const topicData = {
  "online-account-opening": "Open a new Zerodha account online quickly and securely.",
  "offline-account-opening": "Learn about offline account opening and required documents.",
  "company-partnership-huf-account": "Support for company, partnership and HUF account opening.",
  "company-partnership-huf-account-opening": "Support for company, partnership and HUF account opening.",
  "opening": "General account opening support.",
  "nri-account-opening": "Information on NRI trading account setup.",
  "charges-at-zerodha": "View all brokerage and charges details.",
  "zerodha-idfc-first-bank-account": "Support for 3-in-1 bank account setup.",
  "getting-started": "Steps to get started with Zerodha account.",

  "login-credentials": "Help with login ID and password.",
  "account-modification-segment-addition": "Modify account and add segments.",
  "dp-id-bank-details": "Update DP ID and bank details.",
  "your-profile": "Manage your account profile.",

  "trading-faqs": "Frequently asked trading questions.",
  "kite-web-mobile": "Support for Kite platform.",
  "gtt": "Good Till Triggered orders help.",
  "gtt-orders": "Good Till Triggered orders help.",
  "kite-api": "API related support.",

  "fund-withdrawal": "Withdraw funds from your account.",
  "adding-bank-accounts": "Add or manage bank accounts.",
  "adding-funds": "Add money to your trading account.",
  "gtt-orders": "Good Till Triggered orders help.",

  "ledger": "View account ledger.",
  "portfolio": "Manage your investments.",
  "ipo": "IPO related help.",
  "60-day-challenge": "Trading learning challenge details.",

  "referral-program": "Referral rewards program.",

  "understanding-mutual-funds": "Mutual funds education.",
  "about-coin": "About Coin platform.",
  "starting-sip": "Start SIP investment.",
  "managing-portfolio": "Manage Coin portfolio.",
  "coin-app": "Coin app support.",
  "government-securities": "Invest in government securities.",
};

function SupportTopic() {
  const { topic } = useParams();

  const description = topicData[topic];

  return (
    <div className="container p-5 text-center">
      <h1 className="mb-3">
        {topic ? topic.replaceAll("-", " ") : "Support Topic"}
      </h1>

      <p className="text-muted">
        {description || "This topic is not available. Please choose another help topic."}
      </p>

      <Link to="/support" className="btn btn-primary mt-3">
        Back to Support
      </Link>
    </div>
  );
}

export default SupportTopic;