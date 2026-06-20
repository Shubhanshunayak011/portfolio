import React, { useState } from "react";
import { QRCode } from "antd";
import "./Contact.css";
import { personalInfo } from "../../data/portfolioData";
import { 
  MdEmail, 
  MdPhone, 
  MdLocationOn, 
  MdLanguage,
  MdPerson,
  MdSend,
  MdMessage,
  MdCheckCircle,
  MdAutoAwesome
} from "react-icons/md";
import { 
  FaLinkedin, 
  FaGithub, 
  FaTwitter, 
  FaInstagram,
  FaArrowRight 
} from "react-icons/fa";

const Contact = () => {
  const { email, phone, location, socialLinks } = personalInfo;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const text = `
👤 Name: ${formData.name}
📧 Email: ${formData.email}

💬 Message:
${formData.message}
  `;

  const phoneNumber = "9977618388";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    text
  )}`;

  window.open(whatsappUrl, "_blank");

  setSubmitted(true);

  setFormData({
    name: "",
    email: "",
    message: "",
  });
};

  const getSocialIcon = (label) => {
    const icons = {
      LinkedIn: FaLinkedin,
      GitHub: FaGithub,
      Twitter: FaTwitter,
      Instagram: FaInstagram,
    };
    return icons[label] || MdLanguage;
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact__header reveal">
          <span className="section-label">
            <span className="label-dot"></span>
            Contact
          </span>
          <h2 className="section-title">
            Let's <span className="highlight">connect</span> and build
            something great.
          </h2>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="panel contact__card reveal reveal-delay-1">
              <div className="card-glow"></div>
              <div className="contact__icon-wrapper">
                <div className="contact__icon">
                  <MdEmail size={24} />
                </div>
              </div>
              <div className="contact__card-content">
                <span>Email</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div className="card-hover-line"></div>
            </div>

            <div className="panel contact__card reveal reveal-delay-2">
              <div className="card-glow"></div>
              <div className="contact__icon-wrapper">
                <div className="contact__icon">
                  <MdPhone size={24} />
                </div>
              </div>
              <div className="contact__card-content">
                <span>Phone</span>
                <a href={`tel:${phone}`}>{phone}</a>
              </div>
              <div className="card-hover-line"></div>
            </div>

            <div className="panel contact__card reveal reveal-delay-3">
              <div className="card-glow"></div>
              <div className="contact__icon-wrapper">
                <div className="contact__icon">
                  <MdLocationOn size={24} />
                </div>
              </div>
              <div className="contact__card-content">
                <span>Location</span>
                <p>{location}</p>
              </div>
              <div className="card-hover-line"></div>
            </div>

            <div className="panel contact__card reveal reveal-delay-4">
              <div className="card-glow"></div>
              <div className="contact__icon-wrapper">
                <div className="contact__icon">
                  <MdLanguage size={24} />
                </div>
              </div>
              <div className="contact__card-content">
                <span>Social</span>
                <div className="contact__socials">
                  {socialLinks.map((link) => {
                    const Icon = getSocialIcon(link.label);
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link-btn"
                      >
                        <Icon size={14} />
                        <span className="social-link-text">{link.label}</span>
                        <span className="social-link-dot"></span>
                      </a>
                    );
                  })}
                </div>
              </div>
              <div className="card-hover-line"></div>
            </div>
          </div>

          <form
            className="panel contact__form reveal reveal-delay-2"
            onSubmit={handleSubmit}
          >
            <div className="form-header">
              <div className="form-header-icon">
                <MdMessage size={32} />
              </div>
              <h3>Send a Message</h3>
              <p className="form-subtitle">I'll get back to you within 24 hours</p>
            </div>

            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="name">
                  <MdPerson size={16} />
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <div className="field-border"></div>
              </div>

              <div className="contact__field">
                <label htmlFor="email">
                  <MdEmail size={16} />
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <div className="field-border"></div>
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="message">
                <MdMessage size={16} />
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
              <div className="field-border"></div>
            </div>

         <button type="submit" className="contact__submit">
  <span className="btn-glow"></span>
  <span className="submit-text">Send Message</span>
  <MdSend size={18} />
  <span className="submit-shimmer"></span>
</button>

            {submitted && (
              <div className="contact__success">
                <MdCheckCircle size={20} />
                <span className="success-text">Message sent successfully!</span>
                <MdAutoAwesome size={16} className="success-sparkle" />
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;