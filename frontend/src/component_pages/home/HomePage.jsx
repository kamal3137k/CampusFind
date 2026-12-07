import React, { useState } from "react";
import Hero from "./Hero";
import "./HomePage.css";
import Works from "./Works";
import RecentFound from "./RecentFound";
import Navbar from "./Navbar";
import Footer from "../Footer";

function HomePage({ isLogined, setIsLogined }) {
  return (
    <>
      <Navbar  isLogined={isLogined} setIsLogined={setIsLogined}/>
      <Hero isLogined={isLogined}/>
      <Works />
      <RecentFound isLogined={isLogined}/>
      <Footer />
    </>
  );
}

export default HomePage;
