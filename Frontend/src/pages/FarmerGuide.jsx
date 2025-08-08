// src/pages/FarmerGuide.jsx
import React from "react";
import landImg from "../assets/farmer-guide/land.jpg";
import nurseryImg from "../assets/farmer-guide/nursery.jpg";
import pruningImg from "../assets/farmer-guide/pruning.jpg";
import pluckingImg from "../assets/farmer-guide/plucking.jpg";
import "./FarmerGuide.css";

const TOPICS = [
  {
    id: "land",
    title: "Land Preparation",
    img: landImg,
    summary: "Prepare the field, improve soil and drainage before planting."
  },

  {
    id: "nursery",
    title: "Tea Nursery",
    img: nurseryImg,
    summary: "Raise healthy seedlings or rooted cuttings for transplanting."
  },
  
  {
    id: "pruning",
    title: "Tea Pruning",
    img: pruningImg,
    summary: "Pruning shapes the bushes and maintains productivity."
  },
  {
    id: "plucking",
    title: "Tea Plucking",
    img: pluckingImg,
    summary: "Proper plucking techniques preserve plant health and leaf quality."
  }
];

// placeholder used if an image fails to load
const PLACEHOLDER = "https://placehold.co/800x500?text=No+Image";

export default function FarmerGuide() {
  return (
    <div className="farmer-guide-page">
      <header className="fg-header">
        <h2 className="fg-title"> Your Tea Journey Starts Here</h2>
        <p className="fg-sub">Choose a topic below to view the step-by-step instructions and images.</p>
      </header>

      <section className="fg-grid" aria-label="Guide topics">
        {TOPICS.map((t) => (
          <article key={t.id} className="fg-card" tabIndex={0}>
            <div className="fg-card-image">
              <img
                src={t.img}
                alt={t.title}
                onError={(e) => (e.currentTarget.src = PLACEHOLDER)}
                loading="lazy"
              />
            </div>

            <div className="fg-card-body">
              <h3 className="fg-card-title">{t.title}</h3>
              <p className="fg-card-summary">{t.summary}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}