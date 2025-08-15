import React from "react";
import { FaStar } from "react-icons/fa";
import "./appcard.css";

const AppCard = ({ appData }) => {
  return (
    <div className="app-card-wrapper">
      <div className="appcard-top">
        <div className="appcard-image">
          <img src={appData?.image} alt="" />
        </div>
      </div>
      <div className="appcard-bottom">
        <div className="app-card-left">
          <img src={appData?.image} alt="logo" />
        </div>
        <div className="app-card-right">
          <div>
            <div>
              <span className="card-heading">{appData.name}</span>
            </div>
            <div>
              <span className="card-subheading">{appData.developer}</span>
            </div>
            <div>
              <div aria-label="Rated 4.0 stars out of five stars">
                <span className="rating-holder">
                  <span className="card-rating">{appData.rating}</span>
                  <span className="star-icon">
                    <FaStar className="star-icon" />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="installbutton">
          <a href={appData?.downloadLink}>install</a>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
