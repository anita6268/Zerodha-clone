import React from "react";
import { Navigate } from "react-router-dom";

import TopBar from "./TopBar";
import Dashboard from "./Dashboard";

const Home = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;