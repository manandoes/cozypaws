import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import BottomImages from "./components/BottomImages";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <Hero />
      <BottomImages />
    </div>
  </React.StrictMode>
);