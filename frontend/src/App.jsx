import { useState } from "react";
import LostPage from "./component_pages/lostItems/LostPage";
import "./App.css";
import HomePage from "./component_pages/home/HomePage";
import Login from "./component_pages/signInSetup/Login";
import Register from "./component_pages/signInSetup/Register";
import FoundPage from "./component_pages/foundItems/FoundPage";
import Footer from "./component_pages/Footer";

function App() {
  return (
    <>
      <HomePage />
      <LostPage />
      <Footer />
    </>
  );
}

export default App;
