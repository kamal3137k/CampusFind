import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


function Login({setIsLogined}) {
  const url = "http://localhost:5000";
  const [formData, setformData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const OnChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const res = await fetch(`${url}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "invalid email or password");
        return;
      }
      setIsLogined(true);
      navigate("/");

    } catch (err) {
      setError("Could not connect to the server");
    } finally {
      setLoading(false);
    }
  };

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
        <img
          src="/media/CampusFind-logo.svg"
          style={{ width: "4rem", margin: "1rem" }}
          alt="CampusFind logo"
        />
        <h3 style={{ fontWeight: "700" }}>Welcome Back</h3>

        {error && (
          <div className="alert alert-danger py-2 px-3 mt-2" role="alert">
            {error}
          </div>
        )}
        <p className="fg-2">Sign in to continue to CampusFind</p>
        <form
          className="d-flex flex-column mt-4"
          style={{ width: "55vh" }}
          onSubmit={handleLogin}
        >
          <label htmlFor="email" className="mt-4">
            <i className="fa-regular fa-envelope"></i> Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="input-boxes "
            value={formData.email}
            onChange={OnChange}
          />
          <label htmlFor="password">
            <i className="fa-solid fa-lock"></i> Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="^^^^^^^^"
            className="input-boxes"
            value={formData.password}
            onChange={OnChange}
          />
          <button className="btn-boxes" type="submit" disabled={loading}>
            <i className="fa-solid fa-arrow-right-to-bracket"></i>{" "}
            {loading ? "Signing in ..," : "Sign In"}
          </button>
        </form>
        <Link to="/register" style={{ color: "#c084fc" }}>
          Don't have an account?Sign up
        </Link>
        <div
          style={{
            borderBottom: "1px solid #4a484873",
            width: "48vh",
            margin: "1.5rem",
          }}
        ></div>
        <Link to="/" className="fs-sm fg-1">
          <i className="fa-solid fa-arrow-left-long"></i> Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;