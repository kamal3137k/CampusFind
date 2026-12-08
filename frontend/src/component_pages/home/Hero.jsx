import React from 'react';
import {Link} from "react-router-dom";
function Hero({ isLogined }) {
    return (
    <div
      className=""
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/media/mainHeroImg.jpg')",
        backgroundSize: "100%",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <div className="d-flex flex-column align-items-center justify-content-center text-center " style={{paddingTop:"4.7rem"}}>
        <h1 style={{fontSize:"5.5rem", fontWeight:"700"}}>
          Lost something on
          <br /> campus?
        </h1>
        <h2 style={{fontSize:"5.5rem", fontWeight:"700" }} className='hero-h2'>Let's find it together.</h2>
        <p className="fs-lg fg-2 lh-lg font-tabular-nums">
          CampusFind connects students who lose and find things within <br />
          their college — fast, smart, and secure.
        </p>
        <div className='mt-8'>
          <Link to={isLogined?"/lostItems":"/login"} className=" main-btn-1 ">
            <i className="fa-solid fa-magnifying-glass"></i> <span>I Lost Something</span>
          </Link>
          <Link to={isLogined?"/foundItem":"/login"} className=" main-btn-2 " >
            <i className="fa-solid fa-location-dot"></i> <span>I Found Something</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;