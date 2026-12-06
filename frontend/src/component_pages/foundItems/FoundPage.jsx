import React from "react";
import { Link } from "react-router-dom";
function FoundPage() {
  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/media/SignInBG.jpg')",
        backgroundSize: "100%",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <div className="signin-box d-flex flex-column align-items-center my-7">
        <img src="/media/MainLogo.png" style={{ width: "7rem" }} />
        <h3 style={{ fontWeight: "700" }}>Create Account</h3>
        <p className="fg-2">Join the CampusFind community</p>
        <form className="d-flex flex-column mt-4" style={{ width: "55vh" }}>
          <label htmlFor="fullName" className="mt-4">
            <i className="fa-regular fa-user"></i> Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            className="input-boxes "
            placeholder="Jel-so-mee-nah"
          />

          <label htmlFor="email" className="mt-4">
            <i className="fa-regular fa-envelope"></i> Email
          </label>
          <input
            id="email"
            name="email"
            className="input-boxes "
            type="email"
            placeholder="you@example.com"
          />
          <label htmlFor="campus" className="mt-4">
            <i className="fa-solid fa-school"></i> Campus
          </label>
          <select
            id="campus"
            name="campus"
            className="input-boxes "
            placeholder=""
          >
            <option value="IKG PTU main campus,kapurthala">
              IKG PTU main campus,kapurthala
            </option>
            <option value="Others" className="input-boxes">
              Others
            </option>
          </select>

          <label htmlFor="PhoneNo" className="mt-4">
            <i className="fa-regular fa-user"></i> Phone Number
          </label>
          <input
            id="PhoneNo"
            name="PhoneNo"
            type="tel"
            className="input-boxes "
            placeholder="+91 ********"
          />

          <label htmlFor="password">
            <i className="fa-solid fa-lock"></i> Password
          </label>
          <input
            id="password"
            name="password"
            className="input-boxes"
            type="password"
            placeholder="^^^^^^"
          />

          <button className="btn-boxes">
            <i className="fa-solid fa-user-plus"></i> Create Account
          </button>
        </form>
        <Link to="/login" style={{ color: "#c084fc" }}>
          Already have an account? Sign in
        </Link>
        <div
          style={{
            borderBottom: "1px solid #4a484873",
            width: "48vh",
            margin: "1.5rem",
          }}
        ></div>
        <Link to="/" className="fs-sm fg-1" style={{ marginBottom: "1.5rem" }}>
          <i className="fa-solid fa-arrow-left-long"></i> Back to Home
        </Link>
      </div>
    </div>
  );
}

export default FoundPage;
