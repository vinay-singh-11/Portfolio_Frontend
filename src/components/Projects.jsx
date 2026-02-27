import React from "react";
import "./Projects.css";
import PortfolioImg from "../assets/Portfolio.png";
import MusicPlayerImg from "../assets/Music-player.png";
import CollegeImg from "../assets/College.png";
import CalculatorImg from "../assets/Calculator.png";

const projects = [
  { title: "Portfolio", desc: "My personal portfolio.", image: PortfolioImg, demo: "#", code: "#" },
  { title: "Music Player", desc: "Web-based music player.", image: MusicPlayerImg, demo: "#", code: "#" },
  { title: "College", desc: "College website project.", image: CollegeImg, demo: "#", code: "#" },
  { title: "Calculator", desc: "Web calculator.", image: CalculatorImg, demo: "#", code: "#" },
];

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper section-box">
      <h2>My Projects</h2>

      {/* Scroll Wrapper */}
      <div className="projects-scroll">
        {projects.map((p) => (
          <div key={p.title} className="card">
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="card-links">
              <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>
              <a href={p.code} target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}