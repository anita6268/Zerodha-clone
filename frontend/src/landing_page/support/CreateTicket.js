import React from "react";
import { Link } from "react-router-dom";

const supportTopics = [
  {
    heading: "Account Opening",
    icon: "fa fa-plus-circle",
    items: [
      { title: "Online Account Opening", slug: "online-account-opening" },
      { title: "Offline Account Opening", slug: "offline-account-opening" },
      { title: "Company / Partnership / HUF Account", slug: "company-partnership-huf-account" },
      { title: "NRI Account Opening", slug: "nri-account-opening" },
      { title: "Charges at Zerodha", slug: "charges-at-zerodha" },
      { title: "Getting Started", slug: "getting-started" },
    ],
  },

  {
    heading: "Your Account",
    icon: "fa-solid fa-user",
    items: [
      { title: "Login Credentials", slug: "login-credentials" },
      { title: "Account Modification", slug: "account-modification-segment-addition" },
      { title: "DP & Bank Details", slug: "dp-id-bank-details" },
      { title: "Your Profile", slug: "your-profile" },
    ],
  },

  {
    heading: "Trading & Platforms",
    icon: "fa-solid fa-chart-line",
    items: [
      { title: "Trading FAQs", slug: "trading-faqs" },
      { title: "Kite Web & Mobile", slug: "kite-web-mobile" },
      { title: "GTT Orders", slug: "gtt" },
      { title: "Kite API", slug: "kite-api" },
    ],
  },

  {
    heading: "Funds",
    icon: "fa-solid fa-wallet",
    items: [
      { title: "Adding Funds", slug: "adding-funds" },
      { title: "Fund Withdrawal", slug: "fund-withdrawal" },
      { title: "Adding Bank Accounts", slug: "adding-bank-accounts" },
    ],
  },

  {
    heading: "Console",
    icon: "fa-solid fa-circle",
    items: [
      { title: "Ledger", slug: "ledger" },
      { title: "Portfolio", slug: "portfolio" },
      { title: "IPO", slug: "ipo" },
      { title: "60 Day Challenge", slug: "60-day-challenge" },
    ],
  },

  {
    heading: "Coin",
    icon: "fa-solid fa-coins",
    items: [
      { title: "Mutual Funds", slug: "understanding-mutual-funds" },
      { title: "About Coin", slug: "about-coin" },
      { title: "SIP", slug: "starting-sip" },
      { title: "Portfolio", slug: "managing-portfolio" },
    ],
  },
];

function CreateTicket() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">To create a ticket, select a relevant topic</h2>

      <div className="row">
        {supportTopics.map((category) => (
          <div className="col-md-4 mb-4" key={category.heading}>
            <h5>
              <i className={category.icon}></i> {category.heading}
            </h5>

            {category.items.map((item) => (
              <div key={item.slug}>
                <Link
                  to={`/support/topic/${item.slug}`}
                  style={{ textDecoration: "none", lineHeight: "2" }}
                >
                  {item.title}
                </Link>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;