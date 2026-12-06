import { useState } from "react";

import "./App.css";
import HomePage from "./component_pages/home/HomePage";
import Login from "./component_pages/signInSetup/Login";
import Register from "./component_pages/signInSetup/Register";
import FoundPage from "./component_pages/foundItems/FoundPage";

function App() {
  return (
    <>
      <FoundPage/>
    </>
  );
}

export default App;
