import React from "react";
import "./topchart.css";
import { FaStar } from "react-icons/fa";

const TopCharts = ({ appData }) => {
  return (
    <a href="https://play.google.com/store/games?hl=en">
      <div className="top-chart-icons">
        <div className="top-chart-icon-left">
          <span>{appData.id}</span>
        </div>
        <div className="top-chart-icon-right">
          <div className="top-chart-icon--img">
            <img src={appData.image} alt="logo" />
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
        </div>
      </div>
    </a>
  );
};

export default TopCharts;
