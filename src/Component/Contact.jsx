import React, { useState } from "react";
import "./Contact.css";

const CONTACT_EMAIL = "hello@richydevs.co.za";

const MailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2v.3l7.5 5 7.5-5V7h-15z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3a8.5 8.5 0 1 1 15.5-4.6z" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm.9 5h-1.8v6.1l4.6 2.8.9-1.5-3.7-2.2V7z" />
  </svg>
);

const PACKAGE_OPTIONS = [
  "Basic — One-page website (R900)",
  "Professional — Multipage website (R1 500)",
  "Maintenance — Website updates (R500)",
  "Something custom",
];

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    package: PACKAGE_OPTIONS[0],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // No backend yet: opens the visitor's email app with the enquiry filled in.
  // Swap this for an API call (e.g. your Spring Boot endpoint) when ready.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Website enquiry from ${form.name}`;
    const body =
      `Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.package}\n\n${form.message}`;
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid" id="quote">
        <div className="contact-info">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Let us build it</span>
          </div>

          <h2 className="section-heading">Tell us about your business.</h2>

          <p className="contact-text">
            Send a short description of what you do and which package you are
            leaning towards. We reply with the next steps, a timeline and
            anything we need from you to start.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-head">
                <span className="contact-card-icon"><MailIcon /></span>
                <span className="contact-card-label">Email</span>
              </div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="contact-card-text contact-card-link">
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card-head">
                <span className="contact-card-icon"><WhatsAppIcon /></span>
                <span className="contact-card-label">WhatsApp</span>
              </div>
              <p className="contact-card-text">
                Ask in your enquiry and we will send our WhatsApp number straight back.
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-card-head">
                <span className="contact-card-icon"><ClockIcon /></span>
                <span className="contact-card-label">Response time</span>
              </div>
              <p className="contact-card-text">
                Every enquiry is answered within one business day.
              </p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label className="form-field">
              <span className="form-label">Your name</span>
              <input
                type="text"
                name="name"
                placeholder="Thabo Mokoena"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label className="form-field">
              <span className="form-label">Email</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <label className="form-field">
            <span className="form-label">What are you interested in?</span>
            <select name="package" value={form.package} onChange={handleChange}>
              {PACKAGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span className="form-label">Tell us about your business</span>
            <textarea
              name="message"
              rows="4"
              placeholder="What do you do, and what should the website achieve for you?"
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="form-submit">Send enquiry</button>

          {sent && (
            <p className="form-success">
              Thanks! Your email app should open with the enquiry ready to send.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;