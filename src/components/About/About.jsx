import React from "react";
import "./About.css";
import { personalInfo } from "../../data/portfolioData";

const About = () => {
  const { about, highlights, education, experience } = personalInfo;

  return (
    <section className="section_section-alt" id="about">
      <div className="container">
        <div className="about__header reveal">
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Passionate about creating <span className="highlight">premium</span>{" "}
            web experiences.
          </h2>
        </div>

        <div className="about__grid">
          {/* Left - About Text */}
          <div className="panel about__content reveal reveal-delay-1">
            <h3>Who Am I?</h3>
            <p>{about}</p>

            <h3>What Drives Me</h3>
            <div className="about__chips">
              {highlights.map((item) => (
                <span className="about__chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right - Education & Experience */}
          <div className="about__right">
            {/* Education */}
            <div className="panel about__block reveal reveal-delay-2">
              <h3>🎓 Education</h3>
              {education.map((edu) => (
                <div className="about__item" key={edu.degree}>
                  <strong>{edu.degree}</strong>
                  <p>{edu.college}</p>
                  <span>{edu.year}</span>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="panel about__block reveal reveal-delay-3">
              <h3>💼 Experience</h3>
              {experience.map((exp) => (
                <div className="about__item" key={exp.company}>
                  <strong>{exp.role}</strong>
                  <p className="about__company">{exp.company}</p>
                  <p>{exp.description}</p>
                  <span className="about__status">{exp.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;