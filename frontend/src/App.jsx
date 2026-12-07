import { useState } from "react";
import LostPage from "./component_pages/lostItems/LostPage";
import ItemDetailsPage from "./component_pages/lostItems/ItemDetailsPage";
import "./App.css";
import HomePage from "./component_pages/home/HomePage";
import Login from "./component_pages/signInSetup/Login";
import Register from "./component_pages/signInSetup/Register";
import FoundPage from "./component_pages/foundItems/FoundPage";
import Footer from "./component_pages/Footer";
import { Routes, Route } from "react-router-dom";

function App() {
  const [isLogined, setIsLogined] = useState(false);

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage isLogined={isLogined} setIsLogined={setIsLogined} />} />

        <Route
          path="/foundItem"
          element={<FoundPage isLogined={isLogined} />}
        />

        <Route path="/lostItems" element={<LostPage />} />

        <Route path="/lostItems/item/:id" element={<ItemDetailsPage />} />

        <Route
          path="/login"
          element={
            <Login
              setIsLogined={setIsLogined}
            />
          }
        />

        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
