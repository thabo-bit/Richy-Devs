
import React, { useState } from "react";
import "./HeaderHero.css";
import heroImage from "../assets/971.jpg";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#packages", label: "Packages" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function HeaderHero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="hero-wrapper">
      <div className="ambient-glow" />
      <div className="ambient-glow-left" />

      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="brand-logo" onClick={closeMenu}>
            <span className="brand-title">Richy Devs</span>

            <div className="brand-subtitle-wrap">
              <span className="brand-dash" />
              <span className="brand-subtitle">Web Development</span>
              <span className="brand-dash" />
            </div>
          </a>

          <nav className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}

            <a href="#quote" className="btn-quote">
              Get a quote
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`mobile-menu-btn ${menuOpen ? "active" : ""}`}
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#quote"
            onClick={closeMenu}
            className="btn-quote mobile-quote"
          >
            Get a quote
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container hero-main" id="home">
        <div className="hero-grid">

          {/* Hero Content */}
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">
                Web design and development
              </span>
            </div>

            <h1 className="hero-heading">
              Websites that make
              <br className="desktop-break" />
              {" "}small businesses look
              <br className="desktop-break" />
              {" "}serious.
            </h1>

            <p className="hero-description">
              Richy Devs designs and builds clean, mobile-ready websites for
              South African businesses — from one polished landing page to a
              full five-page site. Fixed pricing, plain language, live in days
              rather than months.
            </p>

            <div className="hero-actions">
              <a href="#packages" className="btn-primary">
                See our packages
              </a>

              <a href="#work" className="btn-secondary">
                View our work
              </a>
            </div>

            <div className="trust-bar">
              <span>Fixed prices</span>
              <span className="trust-dot">·</span>
              <span>No hidden fees</span>
              <span className="trust-dot">·</span>
              <span>Handover included</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hero-media-col">
            <div className="arch-wrapper">
              <div className="arch-image-box">
                <img
                  src={heroImage}
                  alt="Richy Devs website development workspace"
                  className="arch-image"
                />

                <div className="arch-overlay" />
                <div className="arch-outline" />
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default HeaderHero;
