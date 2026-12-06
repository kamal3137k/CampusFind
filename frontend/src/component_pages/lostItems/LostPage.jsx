<<<<<<< HEAD
import React from 'react';
function LostPage() {
    return ( <>LostPage</>);
}

export default LostPage;
=======
import React, { useState } from "react";
import { MapPin } from "lucide-react";
import "./LostPage.css";
export const SAMPLE_ITEMS = [
  {
    _id: "1",
    founderName: "Rohan Sharma",
    founderEmail: "rohan.sharma@gmail.com",
    title: "Black Titan Analog Watch",
    description: "Found a black leather strap Titan watch near the reading table.",
    category: "Watch",
    foundLocation: "Central Library, 2nd Floor",
    imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    status: "available"
  },
  {
    _id: "2",
    founderName: "Simran Kaur",
    founderEmail: "simran.kaur@gmail.com",
    title: "Apple AirPods Pro",
    description: "White charging case with a small scratch on the back, found on bench.",
    category: "Electronic",
    foundLocation: "Main Cafeteria",
    imageUrl: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=800&q=80",
    status: "available"
  },
  {
    _id: "3",
    founderName: "Aman Verma",
    founderEmail: "aman.verma@gmail.com",
    title: "Blue Steel Water Bottle",
    description: "1-liter insulated blue steel bottle left near the whiteboard.",
    category: "Bottles",
    foundLocation: "Computer Lab 3, Block B",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    status: "available"
  },
  {
    _id: "4",
    founderName: "Neha Gupta",
    founderEmail: "neha.gupta@gmail.com",
    title: "Brown Leather Wallet & Student ID",
    description: "Contains college ID card and a metro card, no cash inside.",
    category: "Wallet/ID",
    foundLocation: "Auditorium Gate 2",
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    status: "available"
  },
  {
    _id: "5",
    founderName: "Arjun Singh",
    founderEmail: "arjun.singh@gmail.com",
    title: "Dell 65W Laptop Charger",
    description: "Black Type-C laptop adapter left plugged into the wall socket.",
    category: "Electronic",
    foundLocation: "Seminar Hall A",
    imageUrl: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
    status: "available"
  },
  {
    _id: "6",
    founderName: "Priya Mehta",
    founderEmail: "priya.mehta@gmail.com",
    title: "Bike Keys with Red Keychain",
    description: "Set of two keys attached to a red fabric keychain.",
    category: "Keys",
    foundLocation: "Student Parking Lot",
    imageUrl: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
    status: "available"
  }
];

export default function LostPage() {
  const [item] = useState(SAMPLE_ITEMS);
  const [search, setsearch] = useState("");
  const [selectType, setSelectType] = useState("all");

  const filteritem = item.filter((item) => {
    const query = search.trim().toLowerCase();
    const matchResult =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.foundLocation.toLowerCase().includes(query);

    const matchType =
      selectType === "all" ||
      item.category.toLowerCase() === selectType.toLowerCase();

    return matchResult && matchType;
  });

  return (
    <div
      className="container-fluid px-0"
      style={{
        background: "linear-gradient(90deg, #7cc4ff 0%, #9ab4ff 30%, #c792ea 65%, #ff85b3 100%)",
        padding: "24px 32px",
        minHeight: "100vh",
        color: "#0b0d17",
      }}
    >
      <div className="d-flex align-items-center justify-content-between gap-3 pb-3 mb-4 border-bottom lost-heading">
        <h4 className="fw-semibold mb-0 heading-text">Explore Lost Items</h4>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="d-flex align-items-center gap-2"
        >
          <input
            type="text"
            className="form-control rounded-pill px-3 lost-search"
            style={{ width: "270px" }}
            value={search}
            onChange={(e) => setsearch(e.target.value)}
            placeholder="Search Watch, Bottle..."
          />
          <button
            type="submit"
            className="btn rounded-pill fw-semibold text-white px-4 lost-search-button"
            style={{ backgroundColor: "#ff385c" }}
          >
            Search
          </button>
        </form>

        <button
          type="button"
          className="btn btn-success text-white fw-medium px-3 py-2 found-button"
        >
          Add Found Item
        </button>
      </div>

      {filteritem.length === 0 ? (
        <p className="text-muted">Not matching found !</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {filteritem.map((item) => (
            <div key={item._id} className="card border-0 bg-transparent"
        
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover",
                  borderRadius: "16px",
                  display: "block",
                  }}
                  className="lost-card-img"
              />
              <div className="card-body px-0 pt-2 pb-0">
                <h6 className="card-title fw-semibold mb-1">{item.title}</h6>
                <p className="card-text text-muted small mb-0 d-flex align-items-center gap-1">
                  <MapPin size={15} />
                  <span>{item.foundLocation}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
>>>>>>> e02558afead155dd0a9356c959dd9a16f2e80144
