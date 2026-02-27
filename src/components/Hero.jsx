import React, { useEffect, useState } from "react";
import profilePic from "../assets/profile.png";
import "./Hero.css";

export default function Hero() {
  const text = "Hi, I'm Vinay Singh 👋";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <img src={profilePic} alt="Vinay Singh" className="hero-pic"/>
      <h1>{displayText}</h1>
      <p>React Developer | Frontend Specialist</p>
    </section>
  );
}