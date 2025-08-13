import React from "react";
import "./Home.css";
import AppCard from "../../components/appCard/AppCard";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import TopCharts from "../../components/topChart/TopCharts";

const featuredAppsData = [
  {
    id: 1,
    name: "भोटेकोशि कृषि एप",
    image: "bhotekosi.jpeg",
    logo: "kheti-logo.webp",
    developer: "DV Excellus Pvt. Ltd",
    rating: 4.3,
    downloadLink: "https://bhotekoshikrishi.epalikaa.org/download-apk",
  },
  {
    id: 2,
    name: " चौतारा कृषि एप",
    image: "chautara.jpeg",
    logo: "kheti-logo.webp",
    developer: "DV Excellus Pvt. Ltd",
    rating: 4.2,
    downloadLink: "https://chautarasangachokgadhi.epalikaa.org/download-apk",
  },
  {
    id: 3,
    name: "घ्याङलेख कृषि एप",
    image: "ghyanglekh.jpeg",
    logo: "kheti-logo.webp",
    developer: "DV Excellus Pvt. Ltd",
    rating: 4.5,
    downloadLink: "https://ghyanglekhkrishi.epalikaa.org/download-apk",
  },
];
const topChartApps = [
  {
    id: 1,
    name: "ChatGPT",
    image: "chatgpt.png",

    developer: "Productivity",
    rating: 4.5,
    downloadLink: "",
  },
  {
    id: 2,
    name: "Yango - different from a taxi",
    image: "yango.png",

    developer: "Maps & Navigation",
    rating: 4.2,
    downloadLink: "",
  },
  {
    id: 3,
    name: "AliExpress Shopping App",
    image: "aliexpress.png",

    developer: "shopping",
    rating: 4.5,
    downloadLink: "",
  },
  {
    id: 4,
    name: "TikTok Lite - Save Data & Fast",
    image: "tiktoklite.png",

    developer: "Social",
    rating: 4.2,
    downloadLink: "",
  },
  {
    id: 5,
    name: "CapCut - Video Editor",
    image: "capcut.png",

    developer: "Video Players & Editors",
    rating: 4.2,
    downloadLink: "",
  },
  {
    id: 6,
    name: "Facebook Lite",
    image: "faceboklite.png",

    developer: "social",
    rating: 4.5,
    downloadLink: "",
  },
  {
    id: 7,
    name: "WhatApp Messenger",
    image: "whatsapp.png",

    developer: "Communication",
    rating: 4.5,
    downloadLink: "",
  },
  {
    id: 8,
    name: "TikTok",
    image: "tiktok.png",

    developer: "Social",
    rating: 4.2,
    downloadLink: "",
  },
  {
    id: 9,
    name: "Instagram",
    image: "instagram.png",

    developer: "Social",
    rating: 4.5,
    downloadLink: "",
  },
];

const Home = () => {
  return (
    <div className="home-page-wrapper">
      <div className="top-Chart-holder">
        <span className="home-heading">Top Chart</span>
        <div className="top-chart-tab-wrapper">
          <button className="active-tab">Top free</button>
          <button>Top grossing</button>
          <button>Top paid</button>
        </div>

        <div className="top-chart-icon-holder">
          {topChartApps.map((app) => (
            <TopCharts appData={app} key={app.id} />
          ))}
        </div>
      </div>
      <span className="home-heading">Recent New Apps you might like</span>
      <div className="featured-apps-holder">
        {featuredAppsData.map((app) => (
          <AppCard appData={app} key={app.id} />
        ))}
      </div>
      <a href="https://play.google.com/store/games?hl=en" className="see-more">
        <span>See more</span>
      </a>
    </div>
  );
};

export default Home;
