import React from "react";
import "./Footer.css";
import { personalInfo } from "../../data/portfolioData";

const Footer = () => {
  const { name, email, phone, location, socialLinks } = personalInfo;

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              Shubhanshu Nayak
            </a>

            <p>
              Full Stack Developer focused on building clean, responsive and
              premium web experiences with modern frontend and backend
              technologies.
            </p>

            
          </div>

          <div className="footer__nav">
            <h4>Quick Links</h4>
            <div className="footer__links">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__contact">
            <h4>Contact Info</h4>

            <div className="footer__info-list">
              <div className="footer__info-item">
                <small>Email</small>
                <a href={`mailto:${email}`}>{email}</a>
              </div>

              <div className="footer__info-item">
                <small>Phone</small>
                <a href={`tel:${phone}`}>{phone}</a>
              </div>

              <div className="footer__info-item">
                <small>Location</small>
                <p>{location}</p>
              </div>
            </div>
          </div>

          <div className="footer__connect">
            <h4>Connect</h4>

            <div className="footer__social-links">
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

            <div className="footer__availability">
              <span></span>
              Available for new opportunities
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {name}. Crafted with React JS and a
            passion for clean UI.
          </p>

          <div className="footer__bottom-links">
            
            <a href="#home" className="footer__back">
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;