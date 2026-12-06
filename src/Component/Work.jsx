import React from "react";
import "./Work.css";

import portfolioImage from "../assets/Portfolio.png";
import gcptsImage from "../assets/Gcpts.jpeg";
import festivaImage from "../assets/Festiva.png";
import essorImage from "../assets/Escorta.png";
import ibgeImage from "../assets/IBGE1.png";
import kartImage from "../assets/Kart.png";
import lokiImage from "../assets/Loki.png";
import pureSmileImage from "../assets/PureSmile.png";
import soleneImage from "../assets/solene.png";
import kasiImage from "../assets/Kasi.png";
import badeaImage from "../assets/badea.png";

const PROJECTS = [
  {
    category: "Media and photography",
    type: "Business website",
    title: "IBGE Media House",
    description:
      "A website for a full-service media house in Kimberley, showcasing photography, videography and creative services while helping clients explore the portfolio and book sessions.",
    url: "https://www.ibgemedia.co.za/",
    linkText: "Visit website",
    accent: "#d9c7b0",
    visual: "IBGE",
    visualLabel: "Photography & Videography",
    image: ibgeImage,
  },
  {
    category: "E-commerce and retail",
    type: "Web application",
    title: "KART",
    description:
      "A grocery price-comparison platform that helps shoppers compare prices across retailers, discover affordable products and make smarter shopping decisions.",
    url: "https://kart-1-30v5.onrender.com/",
    linkText: "Explore KART",
    accent: "#b9d6d0",
    visual: "KART",
    visualLabel: "Compare. Save. Shop.",
    image: kartImage,
  },
  {
    category: "Events and entertainment",
    type: "Event website",
    title: "FestivaLive",
    description:
      "An event platform promoting Night Live 2025 in Kimberley, with event information, artist details, schedules, pricing and ticket-related information.",
    url: "https://thabo-bit.github.io/FestivaLIve/#Home",
    linkText: "View project",
    accent: "#e8c3ad",
    visual: "FESTIVALIVE",
    visualLabel: "Night Live 2025",
    image: festivaImage,
  },
  {
    category: "Art and creative industries",
    type: "E-commerce website",
    title: "Essor Art",
    description:
      "A contemporary art platform designed to introduce visitors to curated artworks, artists and collections, with an editorial experience and an upcoming collection launch.",
    url: "https://essorart.com/",
    linkText: "Visit website",
    accent: "#d7c9e8",
    visual: "ESSOR ART",
    visualLabel: "Art that moves you.",
    image: essorImage,
  },
  {
    category: "Personal branding",
    type: "Portfolio website",
    title: "Developer Portfolio",
    description:
      "A personal developer portfolio presenting projects, technical skills and experience through a modern digital experience.",
    url: "https://portforlios.vercel.app/",
    linkText: "View portfolio",
    accent: "#c5d1e5",
    visual: "PORTFOLIO",
    visualLabel: "Developer. Creator. Problem solver.",
    image: portfolioImage,
  },
  {
    category: "Government technology",
    type: "Software system",
    title: "GCPTS",
    description:
      "A Government Community Project Transparency System concept designed to improve public visibility into community infrastructure projects, budgets and progress reports.",
    url: null,
    linkText: "Project details coming soon",
    accent: "#c5d9c0",
    visual: "GCPTS",
    visualLabel: "Community Project Transparency",
    image: gcptsImage,
  },
  {
    category: "Home and furniture",
    type: "E-commerce website",
    title: "Lokife Furniture Outlets",
    description:
      "A furniture storefront and custom-order studio showcasing sofas, headboards, dining suites and bespoke sizing with nationwide delivery across South Africa.",
    url: "https://loki-furniture.vercel.app/",
    linkText: "Visit website",
    accent: "#c9c2a8",
    visual: "LOKIFE",
    visualLabel: "Style · Comfort · Quality",
    image: lokiImage,
  },
  {
    category: "Health and aesthetics",
    type: "Appointment website",
    title: "PureSmile & Juane Aesthetics",
    description:
      "A Pretoria studio website for 100% natural peroxide-free teeth whitening and gentle skin care treatments, featuring service details, oral health guides and booking.",
    url: "https://juaneaestheic.vercel.app/",
    linkText: "Visit website",
    accent: "#bfd0c6",
    visual: "PURESMILE",
    visualLabel: "Natural Brightening & Care",
    image: pureSmileImage,
  },
  {
    category: "Fashion and accessories",
    type: "E-commerce storefront",
    title: "Solène / Lina Luxe",
    description:
      "An online boutique for sculpted handbags, acrylic evening clutches, travel carryalls and woven footwear with curated colorways and quick-view shopping.",
    url: "https://solene-jade.vercel.app/",
    linkText: "Visit website",
    accent: "#e2d3c1",
    visual: "SOLÈNE",
    visualLabel: "Timeless Bags & Silhouettes",
    image: soleneImage,
  },
  {
    category: "Streetwear and apparel",
    type: "Lookbook and storefront",
    title: "Kasi Proud",
    description:
      "A Johannesburg township streetwear brand storefront highlighting heavyweight 240–420 GSM tees, hoodies, tracksuits and headwear with street lookbooks and specs.",
    url: "https://aksi-shop.vercel.app/",
    linkText: "Visit website",
    accent: "#d6d9d2",
    visual: "KASI PROUD",
    visualLabel: "From Dust To Drip",
    image: kasiImage,
  },
  {
    category: "Beauty, spa and lifestyle",
    type: "Booking and showcase site",
    title: "Bidaa & Sheila Luxury",
    description:
      "A Randview Shopping Centre studio site for @luxury_by_bns offering Lagos-line lace installations, wig care, braiding, foot scrubs, nail artistry and family lifestyle pieces with online booking and reviews.",
    url: "https://bidea-plum.vercel.app/",
    linkText: "Visit website",
    accent: "#d8c39e",
    visual: "BIDAA & SHEILA",
    visualLabel: "Curated Luxury · @luxury_by_bns",
    image: badeaImage,
  },
];

function Work() {
  return (
    <section className="work-section" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Selected work</span>
            </div>

            <h2 className="section-heading">
              Digital experiences built to make an impact.
            </h2>
          </div>

          <p className="section-intro">
            From business websites to web applications and software systems,
            explore a selection of projects we've designed and developed.
          </p>
        </div>

        <div className="work-grid">
          {PROJECTS.map((project, index) => (
            <article className="work-card" key={project.title}>
              <div
                className="work-image-box"
                style={{ "--project-accent": project.accent }}
              >
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  className="work-image"
                  loading="lazy"
                />

                <span className="project-number">
                  PROJECT {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="work-body">
                <div className="work-meta">
                  <span className="work-tag">
                    {project.category}
                  </span>
                  <span className="work-type">
                    {project.type}
                  </span>
                </div>

                <h3 className="work-title">{project.title}</h3>

                <p className="work-description">
                  {project.description}
                </p>

                {project.url ? (
                  <a
                    href={project.url}
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.linkText}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ) : (
                  <span className="work-link work-link-disabled">
                    {project.linkText}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="work-footnote">
          Have a project in mind? Let's turn your idea into something people
          can experience.
        </p>
      </div>
    </section>
  );
}

export default Work;