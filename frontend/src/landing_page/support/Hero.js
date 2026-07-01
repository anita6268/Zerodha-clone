import React, { useState } from "react";
import { Link } from "react-router-dom";

const topics = [
  { title: "Online Account Opening", slug: "online-account-opening" },
  { title: "Offline Account Opening", slug: "offline-account-opening" },
  { title: "Company / Partnership / HUF Account", slug: "company-partnership-huf-account" },
  { title: "NRI Account Opening", slug: "nri-account-opening" },
  { title: "Charges at Zerodha", slug: "charges-at-zerodha" },
  { title: "Getting Started", slug: "getting-started" },
  { title: "Login Credentials", slug: "login-credentials" },
  { title: "Account Modification", slug: "account-modification-segment-addition" },
  { title: "DP & Bank Details", slug: "dp-id-bank-details" },
  { title: "Trading FAQs", slug: "trading-faqs" },
  { title: "Kite Web & Mobile", slug: "kite-web-mobile" },
  { title: "GTT Orders", slug: "gtt" },
  { title: "Fund Withdrawal", slug: "fund-withdrawal" },
  { title: "Ledger", slug: "ledger" },
  { title: "Portfolio", slug: "portfolio" },
  { title: "IPO", slug: "ipo" },
];

function SupportHero() {
  const [search, setSearch] = useState("");

  const filteredTopics = topics.filter((topic) =>
    topic.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="container-fluid text-white py-5"
      style={{ backgroundColor: "#387ed1" }}
    >
      <div className="container">
        <h1>Support Portal</h1>
        <p>Search for an answer or browse help topics.</p>

        <input
          type="text"
          className="form-control mt-3"
          placeholder="Eg: How do I activate F&O?"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <div
            className="bg-white mt-2 rounded p-2"
            style={{ maxWidth: "600px" }}
          >
            {filteredTopics.length > 0 ? (
              filteredTopics.map((topic) => (
                <div key={topic.slug}>
                  <Link
                    to={`/support/topic/${topic.slug}`}
                    className="text-decoration-none"
                  >
                    {topic.title}
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-dark m-0">No results found</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SupportHero;