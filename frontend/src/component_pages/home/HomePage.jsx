import React from "react";
import Hero from "./Hero";
import "./HomePage.css";
import Works from "./Works";
import RecentFound from "./RecentFound";
import Navbar from "./Navbar";
import Footer from "../Footer";

function HomePage() {
  return (
    <>
      <Navbar/>
      <Hero />
      <Works />
      <RecentFound/>
      <Footer/>

    </>
  );
}

export default HomePage;
