import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageURL} alt={productName} />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore} style={{ marginLeft: "50px" }}>
              Learn More
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay} target="_blank" rel="noopener noreferrer">
              <img src="/media/googlePlayBadge.svg" alt="Google Play Store" 
            style={{ maxWidth: "120px", height:"auto" }} />
            </a>
            <a href={appStore} target="_blank" rel="noopener noreferrer">
              <img
                src="/media/appstoreBadge.svg"
                alt="App Store"
                style={{  maxwidth: "120%", height: "auto" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
