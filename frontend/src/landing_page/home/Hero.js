import React from "react";
import { Link } from "react-router-dom";

function HomeHero() {
  return (
    <div className="container p-5 mb-5">

      <div className="row text-center">

        <img
          src="/media/homeHero.png"
          alt="Investment platform dashboard"
          className="mb-5"
        />

        <h1 className="mt-5">Invest in everything</h1>

        <p className="text-muted">
          Online platform to invest in stocks, derivatives, mutual funds, and more
        </p>

        <div className="d-flex justify-content-center">
           <Link to="/auth?mode=signup" className="btn btn-primary fs-5 px-4 py-2">
            Signup Now
          </Link>
        </div>

      </div>
    </div>
  );
}

export default HomeHero;
