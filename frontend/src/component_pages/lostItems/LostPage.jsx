import React, { useState } from "react";
import { MapPin } from "lucide-react";
import "./LostPage.css";
import { SAMPLE_ITEMS } from "../../data/LostItemsData";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Footer from "../Footer";

export default function LostPage() {
  const [item] = useState(SAMPLE_ITEMS);
  const [search, setsearch] = useState("");
  const [selectType, setSelectType] = useState("all");
  const navigate = useNavigate();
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
    <>
      <div
        className="container-fluid px-0 "
        style={{
          background: "linear-gradient(180deg, #0c0725, #241f38, #110c2d)",
          padding: "27px 32px 50px",
          minHeight: "100vh",
          color: "#0b0d17",
        }}
      >
        <div className="d-flex align-items-center justify-content-between gap-3 pb-3 mb-4 border-bottom lost-heading">
          <h4 className="fw-semibold mb-0 heading-text fg-1">Explore Lost Items</h4>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="d-flex align-items-center gap-2"
          >
            <Link to="/" className="main-btn-2 LostPage-mainBtns">
              <i className="ms-3 fa-solid fa-arrow-left"></i>
              Home{" "}
            </Link>
            <input
              type="text"
              className="form-control lost-search main-btn-2"
              style={{ padding: ".8rem 1.5rem" }}
              value={search}
              onChange={(e) => setsearch(e.target.value)}
              placeholder="Search Watch, Bottle..."
            />
            <button
              type="submit"
              className=" main-btn-1"
              style={{ padding: ".6rem 1.5rem" }}
            >
              Search
            </button>
          </form>

          <span></span>
        </div>

        {filteritem.length === 0 ? (
          <p className="text-muted">Not matching found !</p>
        ) : (
          <div className="row">
            {filteritem.map((item) => (
              <div
                key={item._id}
                className="col-3 offset-1 card border-0 bg-transparent lost-page-item"
                onClick={() => navigate(`/lostItems/item/${item._id}`)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "280px",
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
      <Footer />
    </>
  );
}
