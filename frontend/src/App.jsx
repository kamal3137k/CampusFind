import { useState } from "react";

import "./App.css";
import HomePage from "./component_pages/home/HomePage";
import Login from "./component_pages/signInSetup/Login";
import Register from "./component_pages/signInSetup/Register";

function App() {
  return (
    <>
      <Login/>
      <Register/>
    </>
  );
}

export default App;
