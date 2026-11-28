
import React from "react";
import "./About.css";
import aboutImage from "../assets/programmer-at-work-900x560.webp";

const TagIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 12.6V4a1 1 0 0 1 1-1h8.6a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.6 8.6a1 1 0 0 1-1.4 0L3.3 13.3a1 1 0 0 1-.3-.7zM8 9.5A1.5 1.5 0 1 0 8 6.5a1.5 1.5 0 0 0 0 3z" />
  </svg>
);

const ChatIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3.5V13H5a2 2 0 0 1-2-2V5z" />
    <path d="M18 8h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-.5V21L15 18h-4a2 2 0 0 1-2-2v-1h5a4 4 0 0 0 4-4V8z" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
    <path d="M11 18h2" />
  </svg>
);

const FEATURES = [
  {
    icon: <TagIcon />,
    title: "Fixed pricing",
    text: "You know the price before we start. No hourly surprises and no upsell you did not ask for.",
  },
  {
    icon: <ChatIcon />,
    title: "Straight talking",
    text: "Updates by email or WhatsApp in normal words, with clear timelines for each step.",
  },
  {
    icon: <PhoneIcon />,
    title: "Mobile first",
    text: "Most of your visitors arrive on a phone, so every layout is designed there first.",
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">

        {/* About Image */}
        <div className="about-media">
          <div className="about-arch">
            <img
              src={aboutImage}
              alt="Programmer working on a computer"
              className="about-image"
            />
            <div className="about-overlay" />
          </div>
        </div>

        {/* About Content */}
        <div className="about-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Why Richy Devs</span>
          </div>

          <h2 className="section-heading">
            A small studio with professional standards.
          </h2>

          <p className="about-text">
            Richy Devs is a compact South African web studio. We build one site
            at a time, keep the process simple and explain every step in plain
            language. You get a website that loads quickly on a phone, looks
            credible next to bigger competitors and is easy to hand over to
            your team.
          </p>

          <div className="about-features">
            {FEATURES.map((f) => (
              <div key={f.title} className="about-feature">
                <span className="about-feature-icon">
                  {f.icon}
                </span>

                <h3 className="about-feature-title">
                  {f.title}
                </h3>

                <p className="about-feature-text">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
