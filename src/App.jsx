import React from "react";
import "./App.css";   

import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Toast from "./components/Toast";

export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Toast />
    </div>
  );
}