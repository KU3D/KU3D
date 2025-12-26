import React from "react";
import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Custom from "./pages/Custom.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <Portfolio />
      <Custom />
      <About />
      <Contact />
    </div>
  );
}
