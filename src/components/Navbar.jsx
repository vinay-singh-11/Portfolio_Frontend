import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = ["about", "skills", "projects", "contact"];

  const controlNavbar = () => {
    if (window.scrollY > lastScrollY) setShow(false);
    else setShow(true);
    setLastScrollY(window.scrollY);
  };

  const controlActiveSection = () => {
    const scrollPos = window.scrollY + 150;
    let current = "about";
    sections.forEach((sec) => {
      const el = document.getElementById(sec);
      if (el && scrollPos >= el.offsetTop) current = sec;
    });
    setActiveSection(current);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    window.addEventListener("scroll", controlActiveSection);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
      window.removeEventListener("scroll", controlActiveSection);
    };
  }, [lastScrollY]);

  return (
    <nav className={`navbar ${show ? "navbar-show" : "navbar-hide"}`}>
      <div className="nav-container">
        <div className="brand">Vinay Singh</div>

        <div className="links">
          {sections.map((sec) => (
            <Link
              key={sec}
              to={sec}
              smooth={true}
              duration={500}
              offset={-100}
              className={activeSection === sec ? "active" : ""}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </Link>
          ))}
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </div>

        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {sections.map((sec) => (
            <Link
              key={sec}
              to={sec}
              smooth={true}
              duration={500}
              offset={-100}
              className={activeSection === sec ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}