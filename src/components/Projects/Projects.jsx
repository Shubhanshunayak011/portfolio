import React from "react";
import "./Projects.css";
import { projects } from "../../data/portfolioData";

const Projects = () => {
  return (
    <section className="section section-alt projects-section" id="projects">
      <div className="container">
        <div className="projects__header reveal">
          <span className="section-label">My Projects</span>
          <h2 className="section-title">
            Work that reflects my <span className="highlight">learning</span>{" "}
            journey.
          </h2>
          <p className="section-text">
            These are projects I have built or currently building to sharpen my
            skills and create real-world value.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <article
              className={`panel project__card reveal reveal-delay-${index + 1}`}
              key={project.title}
            >
              <div className="project__image-wrap">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project__image"
                  />
                ) : (
                  <div className="project__image project__image--placeholder"></div>
                )}

                <div className="project__image-overlay"></div>

                <span className="project__status">{project.status}</span>
                <span className="project__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="project__content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project__actions">
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary project__btn"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;