import React from "react";
import { SAMPLE_ITEMS } from "../../data/LostItemsData";
import { Link } from "react-router-dom";

function RecentFound({isLogined}) {
  return (
    <div className="RecentFound-main">
      <div className="container">
        <div className="d-flex flex-column justify-content-center align-items-center">
          <h3 style={{fontSize:'4rem', marginBottom:"1rem"} }>Recently <span className="hero-h2">Found & Reported</span></h3>
          <p className="fs-lg fg-2 d-flex flex-column align-items-center mb-12">
            <span>Every day, students reconnect with their lost items — powered by the</span>
            <span >CampusFind community.</span>
          </p>
          <div className="container mb-12">
            <div className="row " style={{ margin: "0 6rem" }}>
              {SAMPLE_ITEMS.slice(1, 7).map((item) => (
                <div key={item._id} className="col-4 lost-page-item p-3">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "280px",
                      objectFit: "cover",
                      borderTopRightRadius: "1rem",
                      borderTopLeftRadius: "1rem",
                    }}
                  />
                  <div className=" d-flex flex-column gap-5 mx-5 mt-3">
                    <h6 className="mt-5 fw-semibold fs-md">{item.title}</h6>
                    <div className="d-flex align-items-center justify-content-between">
                     <span>
                       <p className="fs-sm fg-1">
                        <i className="fa-solid fa-location-dot me-3"></i>{" "}
                        {item.foundLocation}
                      </p>
                      <p className="fs-sm fg-1">
                        <i className="fa-regular fa-clock me-2"></i>{"  "}
                        {item.timeAgo}
                      </p>
                     </span>
                      <Link to={isLogined?`/lostItems/item/${item._id}`:"/login"} className="fg-1 main-btn-2 fs-sm" style={{padding:".6rem 1.1rem" , fontSize:"12px"}}>
                      View Details <i className="fa-solid fa-arrow-right-long"></i>
                    </Link>
                    </div>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link to={isLogined?"/lostItems":"/login"} className="main-btn-2">View All Activity <i className="ms-3 fa-solid fa-arrow-right-long"></i></Link>
        </div>
      </div>
    </div>
  );
}

export default RecentFound;
