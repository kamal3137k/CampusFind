import React from "react";
import { SAMPLE_ITEMS } from "../../data/LostItemsData";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, User, Mail, Tag, Margin } from "lucide-react";
import { Link } from "react-router-dom";
import "./LostPage.css";
function ItemDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = SAMPLE_ITEMS.find((entry) => entry._id === id);
  if (!item) {
    return (
      <div
        className="container-fluid px-0"
        style={{
          background: "linear-gradient(180deg, #0c0725, #292245, #110c2d)",

          padding: "24px 32px",
          minHeight: "100vh",
        }}
      >
        <div className="container py-5">
          <h4> Item Not Found</h4>
          <span
            onClick={() => {
              navigate("/");
            }}
            className="text-dark fw-mediem"
          >
            Back to Lost Page
          </span>
        </div>
      </div>
    );
  }
  return (
    <div
      className=" px-0"
      style={{
        background: "linear-gradient(180deg, #15112c, #08031c, #1e183e)",

        padding: "24px 32px",
        minHeight: "100vh",
      }}
    >
      <div className="container lost-item-box" style={{ maxWidth: "500px" ,marginTop:"0" , maxHeight:"640px"}}>
        <Link to="/lostItems" className="main-btn-2" style={{padding:".7rem 1.1rem"}}>
          <i className=" fa-solid fa-arrow-left-long"></i>{" "}
          Back to Lost Items{" "}
        </Link>

        <div
          className=" border-0 rounded-4  lost-page-item"
          style={{ transform: "none" }}
        >
          <div
            className="row"
            style={{
              borderRadius: "50px",
            }}
          >
            <div className="col-md-6 d-flex align-items-center justify-content-center ">
              <img
                src={item.imageUrl}
                alt={item.title}
                style={{
                  width: "60vh",
                  maxHeight: "45vh",
                  minHeight: "320px",
                  objectFit: "fit",
                  border: "1px ",
                  borderRadius: "20px",
                  marginTop: "5px",
                }}
              ></img>
            </div>

            <div className="col-md-6 p-4 d-flex flex-column justify-content-center">
              <div className="d-flex align-item-center gap-1  fg-white mb-2">
                <Tag size={15} />
                <span>{item.category}</span>
              </div>
              <h3 className="fg-white">{item.title} </h3>
              <p className="fg-1 fs-sm fw-semibold">{item.description}</p>

              <div className="border-top p-3 d-flex flex-column gap-2 small">
                <div className="d-flex align-items-center  gap-2 fg-3 fs-sm">
                  <User size={15} />
                  <span className="fg-2 fs-sm">
                    <strong> Found By :</strong>
                    {item.founderName}
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2 fg-2 fs-sm">
                  <Mail size={15} />
                  <span>
                    <strong>Email :</strong>
                    {item.founderEmail}
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2 fg-2 fs-sm">
                  <MapPin size={15} />
                  <span>
                    <strong>Location :</strong>
                    {item.foundLocation}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailsPage;
