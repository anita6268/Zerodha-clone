import React from "react";
import { Link } from "react-router-dom";

function SupportPortal() {
  return (
    <div className="container p-5 mb-5">
      <h1 className="mb-5">Support Portal</h1>

      <div className="row">
        {/* Account Opening */}
        <div className="col-md-6 mb-5">
          <h4 className="mb-3">Account Opening</h4>
          <ul className="list-unstyled">
            <li>
              <Link to="/support/topic/online-account-opening" className="text-decoration-none">
                Online Account Opening
              </Link>
            </li>
            <li>
              <Link to="/support/topic/offline-account-opening" className="text-decoration-none">
                Offline Account Opening
              </Link>
            </li>
            <li>
              <Link to="/support/topic/company-partnership-huf-account-opening" className="text-decoration-none">
                Company / Partnership / HUF Account Opening
              </Link>
            </li>
            <li>
              <Link to="/support/topic/nri-account-opening" className="text-decoration-none">
                NRI Account Opening
              </Link>
            </li>
          </ul>
        </div>

        {/* Getting Started */}
        <div className="col-md-6 mb-5">
          <h4 className="mb-3">Getting Started</h4>
          <ul className="list-unstyled">
            <li>
              <Link to="/support/topic/getting-started" className="text-decoration-none">
                Your Zerodha Account
              </Link>
            </li>
            <li>
              <Link to="/support/topic/login-credentials" className="text-decoration-none">
                Login Credentials
              </Link>
            </li>
            <li>
              <Link to="/support/topic/account-modification-segment-addition" className="text-decoration-none">
                Account Modification and Segment Addition
              </Link>
            </li>
          </ul>
        </div>

        {/* Adding Funds */}
        <div className="col-md-6 mb-5">
          <h4 className="mb-3">Adding Funds</h4>
          <ul className="list-unstyled">
            <li>
              <Link to="/support/topic/adding-funds" className="text-decoration-none">
                Adding Funds
              </Link>
            </li>
            <li>
              <Link to="/support/topic/fund-withdrawal" className="text-decoration-none">
                Fund Withdrawal
              </Link>
            </li>
          </ul>
        </div>

        {/* Trading FAQs */}
        <div className="col-md-6 mb-5">
          <h4 className="mb-3">Trading FAQs</h4>
          <ul className="list-unstyled">
            <li>
              <Link to="/support/topic/trading-faqs" className="text-decoration-none">
                Trading FAQs
              </Link>
            </li>
            <li>
              <Link to="/support/topic/gtt-orders" className="text-decoration-none">
                GTT Orders
              </Link>
            </li>
          </ul>
        </div>

        {/* Account */}
        <div className="col-md-6 mb-5">
          <h4 className="mb-3">Account</h4>
          <ul className="list-unstyled">
            <li>
              <Link to="/support/topic/ledger" className="text-decoration-none">
                Ledger
              </Link>
            </li>
            <li>
              <Link to="/support/topic/portfolio" className="text-decoration-none">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/support/topic/ipo" className="text-decoration-none">
                IPO
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <hr className="my-5" />

      {/* Ticket creation heading removed from SupportPortal to avoid duplicate text on SupportPage.
          CreateTicket component renders the ticket topics list/CTA instead. */}
    </div>
  );
}

export default SupportPortal;
