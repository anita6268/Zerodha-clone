import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
  src="/media/anu.jpeg"
  alt="Anita Thakur"
  style={{
    borderRadius: "50%",
    width: "250px",
    height: "250px",
    objectFit: "cover",
  }}
/>
          <h4 className="mt-5">Anita Thakur</h4>
          <h6>B.Tech Student | MERN Stack Developer</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Hi, I'm Anita Thakur, a B.Tech student and aspiring software
            developer. I am passionate about web development and building
            real-world projects using React, Node.js and MongoDB.
          </p>
          <p>
            This Zerodha-inspired trading platform is one of my major projects,
            where I implemented frontend design, backend APIs, database
            integration, and user interaction features. My goal is to
            continuously improve my development skills and create impactful
            software solutions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
