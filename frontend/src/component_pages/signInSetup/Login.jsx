import React from "react";
import { Link } from "react-router-dom";
function Login() {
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
      <div className="signin-box d-flex flex-column align-items-center ">
        <img src="/media/CampusFind-logo.svg" style={{ width: "4rem" , margin:"1rem" }}  />
        <h3 style={{fontWeight:"700"}}>Welcome Back</h3>
        <p className="fg-2">Sign in to continue to CampusFind</p>
        <form className="d-flex flex-column mt-4" style={{width:"55vh"}}>
          <label htmlFor="email" className="mt-4">
            <i className="fa-regular fa-envelope"></i> Email
          </label>
          <input id="email" name="email" type="email" placeholder="you@example.com" className="input-boxes "/>
          <label htmlFor="password">
            <i className="fa-solid fa-lock"></i> Password
          </label>
          <input id="password" name="password" type="password" placeholder="^^^^^^^^" className="input-boxes"/>
          <button className="btn-boxes">
            <i className="fa-solid fa-arrow-right-to-bracket"></i> Sign In
          </button>
        </form >
          <Link to="/register" style={{color:"#c084fc"}}>Don't have an account?Sign up</Link>
            <div style={{borderBottom:"1px solid #4a484873" , width:"48vh" , margin:"1.5rem"}}></div>
            <Link to="/" className="fs-sm fg-1"><i className="fa-solid fa-arrow-left-long"></i> Back to Home</Link>
            
      </div>
    </div>
  );
}
// just fix hlo
export default Login;
