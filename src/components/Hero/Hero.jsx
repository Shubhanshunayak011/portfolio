import React from "react";
import "./Hero.css";
import { personalInfo } from "../../data/portfolioData";
import Logo from "../../assets/logo.png"

const Hero = () => {
  const { name, role, tagline, socialLinks, stats } = personalInfo;

  const initials = name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .slice(0, 2);

  return (
    <section className="hero section" id="home">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow reveal">
            <span className="eyebrow-dot"></span>
            FULLSTACK DEVELOPER 
          </span>

          <h1 className="reveal reveal-delay-1">
            Hi, I'm <span className="highlight">{name}</span>
          </h1>

          <div className="hero__actions reveal reveal-delay-3">
            <a href="#contact" className="btn btn-primary">
              Get In Touch
            </a>
            <a href="#about" className="btn btn-secondary">
              Know More
            </a>
          </div>

          <div className="hero__socials reveal reveal-delay-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero__visual reveal reveal-delay-2">
          <div className="hero__card">
            <div className="hero__avatar-ring">
              <div className="hero__avatar">
                 <img src={Logo} alt="my_image" />
              </div>
            </div>

            <div className="hero__badge">
              <span className="badge-dot"></span>
              Available for work
            </div>

            <div className="hero__card-details">
              {stats.map((stat) => (
                <div className="hero__card-stat" key={stat.label}>
                  <strong>{stat.number}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll reveal reveal-delay-4">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;