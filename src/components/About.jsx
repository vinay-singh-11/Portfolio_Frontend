import React from "react";
import profilePic from "../assets/profile.png";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section-wrapper section-box">
      <h2>About Me</h2>
      <img src={profilePic} alt="Vinay Singh" />
      <p>
        Hi, I'm Vinay Singh 👋 <br />
        React Developer | Frontend Specialist <br />
        I build modern, scalable web apps using React, JS, and modern UI frameworks.
      </p>
    </section>
  );
}