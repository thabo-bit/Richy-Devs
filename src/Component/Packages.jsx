
import React from "react";
import "./Packages.css";

const CheckIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const TagIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 12.6V4a1 1 0 0 1 1-1h8.6a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.6 8.6a1 1 0 0 1-1.4 0L3.3 13.3a1 1 0 0 1-.3-.7zM8 9.5A1.5 1.5 0 1 0 8 6.5a1.5 1.5 0 0 0 0 3z" />
  </svg>
);

const LaptopIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="5" width="16" height="11" rx="1.5" />
    <path d="M2 19h20" />
  </svg>
);

const ToolsIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 6.7-6.7" />
    <path d="M4 4l6 6M3 8l5-5" />
  </svg>
);

const PACKAGES = [
  {
    tag: "Starter",
    icon: <TagIcon />,
    title: "Basic Package",
    subtitle: "One-page website",
    price: "R900",
    description:
      "A simple, professional website for individuals and small businesses that need one clean page that does the job.",
    features: [
      "Single-page website design",
      "Mobile-friendly and responsive layout",
      "Business introduction and about section",
      "Services or products section",
      "Contact information",
      "WhatsApp contact button",
      "Social media links",
      "Basic functionality",
    ],
    cta: "Start with the basic site",
  },
  {
    tag: "Most popular",
    icon: <LaptopIcon />,
    title: "Professional Package",
    subtitle: "Multipage website",
    price: "R1 500",
    featured: true,
    description:
      "A complete website for businesses that need more information across several pages and a proper structure.",
    features: [
      "Up to 5 pages (Home, About, Services, Contact and more)",
      "Custom website design",
      "Mobile-friendly and responsive layout",
      "Working contact form",
      "WhatsApp integration",
      "Social media integration",
      "Navigation menu on every page",
      "Basic SEO setup",
    ],
    cta: "Choose the multipage site",
  },
  {
    tag: "Ongoing care",
    icon: <ToolsIcon />,
    title: "Maintenance Package",
    subtitle: "Website updates",
    price: "R500",
    description:
      "Already have a website? We keep it updated, accurate and looking professional without a full rebuild.",
    features: [
      "Update existing website content",
      "Change text and images",
      "Update contact information",
      "Add or remove sections",
      "Update business details",
      "Fix minor layout issues",
      "Basic website improvements",
    ],
    cta: "Book a website update",
  },
];

function Packages() {
  return (
    <section className="packages-section" id="packages">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Packages</span>
            </div>

            <h2 className="section-heading">
              Clear packages, fixed prices, no surprises.
            </h2>
          </div>

          <p className="section-intro">
            Every package includes a mobile-friendly layout, fast loading pages
            and a short handover walkthrough so you know how to keep the basics
            up to date.
          </p>
        </div>

        <div className="packages-grid">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.title}
              className={`package-card${
                pkg.featured ? " package-card--featured" : ""
              }`}
            >
              <div className="package-top">
                <span className="package-tag">{pkg.tag}</span>
                <span className="package-icon">{pkg.icon}</span>
              </div>

              <h3 className="package-title">{pkg.title}</h3>
              <p className="package-subtitle">{pkg.subtitle}</p>

              <div className="package-price">
                <span className="price-amount">{pkg.price}</span>
                <span className="price-note">Once-off</span>
              </div>

              <p className="package-description">{pkg.description}</p>

              <ul className="package-features">
                {pkg.features.map((feature) => (
                  <li key={feature}>
                    <span className="feature-check">
                      <CheckIcon />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="#quote" className="package-btn">
                {pkg.cta}
              </a>
            </article>
          ))}
        </div>

        <div className="custom-quote">
          <p>
            Need something different — an online shop, a booking system or
            extra pages? We quote custom builds after one short chat.
          </p>

          <a href="#quote" className="custom-quote-btn">
            Ask for a custom quote
          </a>
        </div>
      </div>
    </section>
  );
}

export default Packages;
