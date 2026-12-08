import { Columns } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer style={{backgroundColor:"#0A0A12" , padding:"4rem",}}>
      <div className="container">
        <div className="row  pb-4">
          <div className="col-3 offset-1 col-md-5">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                src="/media/CampusFind-logo.svg"
                alt="CampusFind"
                className="pb-4"
                style={{ width: "36px", height: "40px" }}
              />
              <span className="fw-semibold fg-white mb-5 fs-lg" >CampusFind</span>
            </div>
            <p className="fg-2 mb-1">Tech meets kindness.</p>
            <p className="fg-4 fs-sm mb-0">
              Making campuses better, one found item at a time.
            </p>
          </div>

          <div className="col-3 col-md-4">
            <h6 className=" fw-semibold fg-white mb-5 fs-lg">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/" className="fg-2">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/" className="fg-2">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/" className="fg-2">
                  Join
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-3 col-md-3 fg-white">
            <h6 className="fs-lg fw-semibold  mb-6">Connect With Us</h6>
            <div className="d-flex align-items-center gap-2 fg-2 fs-lg ">
                <i className="fa-brands fa-linkedin ms-4"></i>
                <i className="fa-brands fa-instagram ms-5"></i>
              <i className="fa-brands fa-square-github ms-5"></i>
            </div>
          </div>
        </div>

        <hr className="border-secondary opacity-25 my-3" />

        <div className="row pt-2 ">
          <div className="col-9 offset-1 d-flex  flex-sm-row justify-content-between align-items-center gap-2 mt-4">
            <p className=" fw-normal fs-sm mb-0  fg-4">
              © 2025 CampusFind. All rights reserved.
            </p>
            <p className="fg-2  text-light mb-0">
              Powered by <span className="fw-semibold">developed by J&K&H</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
