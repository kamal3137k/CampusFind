import React from "react";
function Works() {
  return (
    <div className="works-main ">
      <div className="d-flex flex-column align-items-center">
        <h1 style={{ fontSize: "4rem" ,marginBottom:"1rem"}}>How It <span className="hero-h2">Works</span></h1>
        <p className="fs-lg fg-2">
          {" "}
          Three simple steps to reunite with your lost items
        </p>
        <div className="container " style={{marginTop:"2.4rem"}}>
          <div className="row ">
            <div className="col-1"></div>
            <div className="col  workPage-Mainboxes  ">
              <i className="fa-solid fa-arrow-up-from-bracket fs-5xl my-8  fs-2xl"></i>
              <h4 className="fs-xl fw-bolder pt-6" style={{borderTop:"1px solid #5752527d"}}>Post Your Item</h4>
              <p className="fg-2 fs-sm mt-5 mb-8">
                Report what you lost or found with details and photos in
                seconds.
              </p>
            </div>
            <div className="col workPage-Mainboxes ">
              <i className="fa-solid fa-bell fs-5xl my-8" ></i>
              <h4 className="fs-xl fw-bolder pt-6" style={{borderTop:"1px solid #5752527d"}}>Get Alerted</h4>
              <p className="fg-2 fs-sm mt-5 mb-8">
                CampusFind notifies nearby users and matches lost items with
                found ones.
              </p>
            </div>
            <div className="col workPage-Mainboxes ">
              <i className="fa-solid fa-people-arrows fs-5xl my-8" ></i>
              <h4 className="fs-xl fw-bolder pt-6" style={{borderTop:"1px solid #5752527d"}}>Reconnect</h4>
              <p className="fg-2 fs-sm mt-5 mb-8">
                Arrange a safe pickup and reunite with your belongings on
                campus.
              </p>
            </div>
            <div className="col-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Works;
