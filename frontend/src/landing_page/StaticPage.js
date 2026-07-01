import React from "react";

function StaticPage({ title, description, extraLink, extraLinkText }) {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">{title}</h1>
        <p className="mt-3">{description}</p>
        {extraLink && (
          <a href={extraLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">
            {extraLinkText || "Learn more"}
          </a>
        )}
      </div>
    </div>
  );
}

export default StaticPage;
