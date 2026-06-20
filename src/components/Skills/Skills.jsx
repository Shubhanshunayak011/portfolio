import React from "react";
import "./Skills.css";
import { skills } from "../../data/portfolioData";

const Skills = () => {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="skills__header reveal">
          <span className="section-label">My Skills</span>
          <h2 className="section-title">
            Full Stack technologies I use to build{" "}
            <span className="highlight">modern web applications</span>.
          </h2>
        </div>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <div className="skills__card reveal" key={skill.category}>
              <div className="skills__card-head">
                <span className="skills__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{skill.category}</h3>
                  <p className="skills__card-desc">{skill.description}</p>
                </div>
              </div>

              <div className="skills__items">
                {skill.items.map((item) => (
                  <span className="skills__chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;