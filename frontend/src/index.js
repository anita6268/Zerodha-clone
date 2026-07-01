import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

/* Pages */
import HomePage from "./landing_page/home/HomePage";
import Signup from "./landing_page/signup/Signup";
import Login from "./landing_page/signup/Login";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import SupportTopic from "./landing_page/support/SupportTopic";

/* Static Pages */
import StaticPage from "./landing_page/StaticPage";
import OpenAccount from "./landing_page/OpenAccount";

/* Dashboard */
import Dashboard from "./components/DashboardBridge";

/* Layout */
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";

/* Protected Route */
import ProtectedRoute from "./routes/ProtectedRoute";

/* Styles */
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>

      <Navbar />

      <div style={{ minHeight: "80vh" }}>
        <Routes>

          {/* HOME */}
          <Route path="/" element={<HomePage />} />

          {/* AUTH */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* 🔥 PROTECTED DASHBOARD */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* MAIN PAGES */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/pricing" element={<PricingPage />} />

          {/* SUPPORT */}
          <Route path="/support" element={<SupportPage />} />
          <Route path="/support/topic/:topic" element={<SupportTopic />} />

          {/* STATIC PAGES */}
          <Route path="/referral" element={<StaticPage title="Referral Programme" />} />
          <Route path="/careers" element={<StaticPage title="Careers" />} />
          <Route path="/press" element={<StaticPage title="Press & Media" />} />
          <Route path="/csr" element={<StaticPage title="CSR" />} />
          <Route path="/contact" element={<StaticPage title="Contact" />} />
          <Route path="/charges" element={<StaticPage title="Charges" />} />
          <Route path="/downloads" element={<StaticPage title="Downloads" />} />

          {/* ACCOUNT */}
          <Route path="/open-account" element={<OpenAccount />} />
          <Route path="/fund-transfer" element={<StaticPage title="Fund Transfer" />} />
          <Route path="/challenge" element={<StaticPage title="60 Day Challenge" />} />

          {/* 404 */}
          <Route path="*" element={<StaticPage title="404 Page Not Found" />} />

        </Routes>
      </div>

      <Footer />

    </BrowserRouter>
  </React.StrictMode>
);