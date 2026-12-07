import React from "react";
import { SAMPLE_ITEMS } from "../../data/LostItemsData";
import { useParams,useNavigate } from "react-router-dom";
import { MapPin, User, Mail, Tag, Margin } from "lucide-react";
import "./LostPage.css";
function ItemDetailsPage() {
    const{id}=useParams();
    const navigate=useNavigate();
    const item=SAMPLE_ITEMS.find((entry)=>entry._id===id);
    if(!item){
        return(
            <div className="container-fluid px-0"
            style={{
                background: "linear-gradient(90deg, #7cc4ff 0%, #9ab4ff 30%, #c792ea 65%, #ff85b3 100%)",
                padding:"24px 32px",
                minHeight:"100vh",
            }}>
                <div className="container py-5">
               <h4> Item Not Found</h4>
               <span 
               onClick={()=>{ navigate("/") }}
               className="text-dark fw-mediem"
               >
               Back to Lost Page
               </span>
                </div>
            </div>
        );    
    }
    return(
        <div 
        className="container-fluid px-0"
        style={{
           background: "linear-gradient(90deg, #7cc4ff 0%, #9ab4ff 30%, #c792ea 65%, #ff85b3 100%)",
           padding:"24px 32px",
           minHeight:"100vh", 
        }}
        >
            <div className="container " style={{maxWidth:"600px"
            }}
            
            >
                <div className="mb-3 p-5">
              <span onClick={()=>navigate("/")}
                className="text-dark fw-medium mb-4"
                >
                 <button className="btn btn-grad" 
                 
                 >Back to Home Page </button>
                  
              </span>
             </div>
             <div className="card border-0 rounded-4 overflow-hidden bg-white"
            
              >
             <div className="row" 
             style={{
                borderRadius:"50px"
             }}
             >
             <div className="col-md-6 d-flex align-items-center justify-content-center "> 
                <img 
                src={item.imageUrl}
                alt={item.title}
                style={{
                    width:"375px",
                   maxHeight:"375px",
                    minHeight:"320px",
                    objectFit:"fit",
                    display:"block",
                    border:"1px ",
                    borderRadius:"20px",
                    marginTop:"5px"
                }}
                >
                </img>
             </div>
                
             <div className="col-md-6 p-4 d-flex flex-column justify-content-center">
                <div className="d-flex align-item-center gap-1 text-muted small mb-2">
                 <Tag size={15}/>
                 <span>{item.category}</span>
                </div>
                <h3 >{item.title} </h3>
                <p>{item.description}</p>

                <div className="border-top p-3 d-flex flex-column gap-2 small">
                    <div className="d-flex align-items-center  gap-2">
                        <User size={15}/>
                        <span>
                            <strong> Found By :</strong>{item.founderName}
                        </span>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                   <Mail size={15}/>
                   <span>
                    <strong>Email :</strong>{item.founderEmail}
                   </span>
                    </div>
                     <div className="d-flex align-items-center gap-2">
                   <MapPin size={15}/>
                   <span>
                    <strong>Location :</strong>{item.foundLocation}
                   </span>
                    </div>

                </div>
            </div>   


             </div>
             </div>
            </div>

        </div>
    )
    
}

export default ItemDetailsPage;