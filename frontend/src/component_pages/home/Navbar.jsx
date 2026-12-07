import React, { useState } from "react";
import { Link } from "react-router-dom";
function Navbar({ isLogined, setIsLogined }) {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div className="home-navbar px-6 py-3">
      <div className="row">
        <div className="col-1"></div>
        <div className="col-10 d-flex  align-items-center ">
          <Link to="/" className="d-flex align-items-center ">
            <img
              className="navbar-logo me-3"
              src="/media/CampusFind-logo.svg"
              style={{ width: "5%" }}
            />{" "}
            <span className="hero-h2 fs-lg fw-bold ">CampusFind</span>
          </Link>
          {isLogined ? (
            <Link
              to="/"
              className="main-btn-1"
              style={{ padding: "10px 24px" }}
              onClick={()=>{setIsLogined(false)}}
            >
              <i className="fa-solid fa-arrow-right-to-bracket"></i> Logout
            </Link>
          ) : (
            <Link
              to="/login"
              className="main-btn-1"
              style={{ padding: "10px 24px" }}
            >
              <i className="fa-solid fa-arrow-right-to-bracket"></i> Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
