import { useState } from "react";
import LostPage from './component_pages/lostItems/LostPage';
import ItemDetailsPage from "./component_pages/lostItems/ItemDetailsPage";
import "./App.css";
import HomePage from "./component_pages/home/HomePage";
import Login from "./component_pages/signInSetup/Login";
import Register from "./component_pages/signInSetup/Register";
import FoundPage from "./component_pages/foundItems/FoundPage";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LostPage />} />
      <Route path="/item/:id" element={<ItemDetailsPage />} />
      <Route path="/FoundPage" element={<FoundPage/>}/>
    </Routes>
  );
}

export default App;