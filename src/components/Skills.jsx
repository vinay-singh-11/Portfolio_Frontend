import React from "react";
import "./Skills.css";
import HtmlIcon from "../assets/Html.png";
import CssIcon from "../assets/Css.png";
import JsIcon from "../assets/Js.png";
import ReactIcon from "../assets/React.png";
import NodeIcon from "../assets/Node.png";
import MongoIcon from "../assets/Mongodb.png";
const skills = [
  { name: "HTML", icon: HtmlIcon, value: 90 },
  { name: "CSS", icon: CssIcon, value: 85 },
  { name: "JavaScript", icon: JsIcon, value: 95 },
  { name: "React.js", icon: ReactIcon, value: 90 },
  { name: "Node.js", icon: NodeIcon, value: 80 },
  { name: "Mongodb", icon: MongoIcon, value: 90 },

];

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper section-box">
      <h2>My Skills</h2>
      <div className="skills-grid horizontal-row">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-card" style={{ "--skill-level": `${skill.value}%` }}>
            <img src={skill.icon} alt={skill.name} />
            <h3>{skill.name}</h3>
            <div className="skill-bar"><span></span></div>
          </div>
        ))}
      </div>
    </section>
  );
}