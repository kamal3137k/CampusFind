import React, { useState } from "react";
import { MapPin } from "lucide-react";
import "./LostPage.css";
import { useNavigate } from "react-router-dom";
import { SAMPLE_ITEMS } from "../data/sampleData";

export default function LostPage() {
  const [item] = useState(SAMPLE_ITEMS);
  const [search, setsearch] = useState("");
  const [selectType, setSelectType] = useState("all");
 const navigate=useNavigate();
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
             onClick={() => navigate(`/FoundPage`)}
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
         onClick={() => navigate(`/item/${item._id}`)}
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
