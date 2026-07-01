import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">

        <div className="row mt-5">

          {/* Logo Section */}
          <div className="col">
            <img
              src="/media/logo.svg"
              alt="Logo"
              style={{ width: "140px" }}
            />
            <p className="mt-2">
              © 2026 Anita Thakur. Educational Project.
            </p>
          </div>

          {/* Company */}
          <div className="col">
            <h6>Company</h6>

            <Link to="/about">About</Link><br />
            <Link to="/products">Products</Link><br />
            <Link to="/pricing">Pricing</Link><br />
            <Link to="/referral">Referral programme</Link><br />
            <Link to="/careers">Careers</Link><br />

            <a
              href="https://zerodha.tech"
              target="_blank"
              rel="noreferrer"
            >
              Zerodha.tech
            </a>
            <br />

            <Link to="/press">Press & media</Link><br />
            <Link to="/csr">Zerodha cares (CSR)</Link><br />
          </div>

          {/* Support */}
          <div className="col">
            <h6>Support</h6>

            <Link to="/contact">Contact</Link><br />
            <Link to="/support">Support portal</Link><br />

            <a
              href="https://zerodha.com/z-connect"
              target="_blank"
              rel="noreferrer"
            >
              Z-Connect blog
            </a>
            <br />

            <Link to="/charges">List of charges</Link><br />
            <Link to="/downloads">Downloads & resources</Link><br />
          </div>

          {/* Account */}
          <div className="col">
            <h6>Account</h6>

            <Link to="/open-account">Open an account</Link><br />
            <Link to="/fund-transfer">Fund transfer</Link><br />
            <Link to="/challenge">60 day challenge</Link><br />
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-5 text-muted" style={{ fontSize: "13px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE & BSE – SEBI registered broker.
            This is an educational project clone. All market data and references
            are for learning purposes only.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;