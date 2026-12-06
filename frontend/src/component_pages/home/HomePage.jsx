import React from "react";
import Hero from "./Hero";
import "./HomePage.css";
import Works from "./Works";
import RecentFound from "./RecentFound";
import Navbar from "./Navbar";

function HomePage() {
  return (
    <>
      <Navbar/>
      <Hero />
      <Works />
      <RecentFound/>
    </>
  );
}

export default HomePage;
