
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function FoundPage() {
  const [formData, setFormData] = useState({
    founderName: "",
    founderEmail: "",
    title: "",
    description: "",
    category: "",
    foundLocation: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/found-items",
        formData
      );

      console.log(response.data);
      alert("Found item reported successfully!");

      setFormData({
        founderName: "",
        founderEmail: "",
        title: "",
        description: "",
        category: "",
        foundLocation: "",
        imageUrl: "",
      });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong!");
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

        <h3 style={{ fontWeight: "700" }}>Report Found Item</h3>
        <p className="fg-2">Help someone find their lost belongings</p>

        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column mt-4"
          style={{ width: "55vh" }}
        >
          <label htmlFor="founderName" className="mt-4">
            <i className="fa-regular fa-user"></i> Founder Name
          </label>
          <input
            id="founderName"
            name="founderName"
            type="text"
            className="input-boxes"
            placeholder="Enter your name"
            value={formData.founderName}
            onChange={handleChange}
            required
          />

          <label htmlFor="founderEmail" className="mt-4">
            <i className="fa-regular fa-envelope"></i> Founder Email
          </label>
          <input
            id="founderEmail"
            name="founderEmail"
            type="email"
            className="input-boxes"
            placeholder="you@example.com"
            value={formData.founderEmail}
            onChange={handleChange}
            required
          />

          <label htmlFor="title" className="mt-4">
            <i className="fa-solid fa-tag"></i> Item Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            className="input-boxes"
            placeholder="e.g. Black Titan Analog Watch"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="description" className="mt-4">
            <i className="fa-regular fa-file-lines"></i> Description
          </label>
          <textarea
            id="description"
            name="description"
            className="input-boxes"
            placeholder="Describe the found item..."
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="category" className="mt-4">
            <i className="fa-solid fa-layer-group"></i> Category
          </label>
          <select
            id="category"
            name="category"
            className="input-boxes"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select Category</option>
            <option value="Watch">Watch</option>
            <option value="Electronic">Electronic</option>
            <option value="Bottles">Bottles</option>
            <option value="Wallet/ID">Wallet/ID</option>
            <option value="Keys">Keys</option>
            <option value="Bags">Bags</option>
            <option value="Stationery">Stationery</option>
            <option value="Accessories">Accessories</option>
          </select>

          <label htmlFor="foundLocation" className="mt-4">
            <i className="fa-solid fa-location-dot"></i> Found Location
          </label>
          <input
            id="foundLocation"
            name="foundLocation"
            type="text"
            className="input-boxes"
            placeholder="e.g. Central Library, 2nd Floor"
            value={formData.foundLocation}
            onChange={handleChange}
            required
          />

          <label htmlFor="imageUrl" className="mt-4">
            <i className="fa-regular fa-image"></i> Image URL
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            className="input-boxes"
            placeholder="Enter image URL"
            value={formData.imageUrl}
            onChange={handleChange}
          />

          <button type="submit" className="btn-boxes mt-4">
            <i className="fa-solid fa-paper-plane"></i> Submit Found Item
          </button>
        </form>

        <Link to="/" className="fs-sm fg-1" style={{ margin: "1.5rem" }}>
          <i className="fa-solid fa-arrow-left-long"></i> Back to Home
        </Link>
      </div>
    </div>
  );
}

export default FoundPage;
