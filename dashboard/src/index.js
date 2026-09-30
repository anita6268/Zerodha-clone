import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";

import AuthBridge from "./components/AuthBridge";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* SINGLE AUTH ENTRY POINT (token handoff) */}
        <Route path="/*" element={<AuthBridge />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);