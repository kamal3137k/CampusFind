import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [formData, setformData] = useState({
    fullName: "",
    phoneNo: "",
    campus: "IKG PTU main campus,kapurthala",
    email: "",
    password: "",
  });

  const handle = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const url = "http://localhost:5000";
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${url}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }
      navigate("/login");
    } catch (err) {
      setError("Server error");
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
      <div className="signin-box d-flex flex-column align-items-center my-7">
        <img
          src="/media/CampusFind-logo.svg"
          style={{ width: "4rem", margin: "1rem" }}
          alt="CampusFind logo"
        />
        <h3 style={{ fontWeight: "700" }}>Create Account</h3>
        <p className="fg-2">Join the CampusFind community</p>

        {error && (
          <div className="alert alert-danger py-2 px-3 mt-2" role="alert">
            {error}
          </div>
        )}

        <form
          className="d-flex flex-column mt-4"
          style={{ width: "55vh" }}
          onSubmit={handleSubmit}
        >
          <label htmlFor="fullName" className="mt-4">
            <i className="fa-regular fa-user"></i> Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            className="input-boxes "
            placeholder="Jel-so-mee-nah"
            value={formData.fullName}
            onChange={handle}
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
            value={formData.email}
            onChange={handle}
          />

          <label htmlFor="campus" className="mt-4">
            <i className="fa-solid fa-school"></i> Campus
          </label>
          <select
            id="campus"
            name="campus"
            className="input-boxes "
            value={formData.campus}
            onChange={handle}
          >
            <option value="IKG PTU main campus,kapurthala">
              IKG PTU main campus,kapurthala
            </option>
            <option value="Others" className="input-boxes">
              Others
            </option>
          </select>

          <label htmlFor="phoneNo" className="mt-4">
            <i className="fa-regular fa-user"></i> Phone Number
          </label>
          <input
            id="phoneNo"
            name="phoneNo"
            type="tel"
            className="input-boxes "
            placeholder="+91 ********"
            value={formData.phoneNo}
            onChange={handle}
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
            value={formData.password}
            onChange={handle}
          />

          <button className="btn-boxes" type="submit" disabled={loading}>
            <i className="fa-solid fa-user-plus"></i>{" "}
            {loading ? "Creating Account..." : "Create Account"}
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

export default Register;