import React from "react";
import { Link } from "react-router-dom";
import "./LandPreparation.css"; // we will create styles for this
import img1 from "../assets/farmer-guide/land preparation/img1.jpg";
import img2 from "../assets/farmer-guide/land preparation/img2.jpg";

export default function LandPreparation() {
  return (
    <div className="land-prep-page">
      <header className="lp-header">
        <h1>Land Preparation & Soil Rehabilitation</h1>
        <p>
          Replanting tea fields is a long-term investment — done right, it boosts yields and soil health.
        </p>
      </header>

      {/* ADD two images below title */}
        <div className="lp-banner-images">
          <img src={img1} alt="Land preparation field view" />
          <img src={img2} alt="Land rehab work" />
        </div>

      <section>
        <h2>Why Land Preparation and Soil Rehabilitation?</h2>
        <ul>
          <li>Many tea fields are old and less productive.</li>
          <li>Replanting boosts yield – but only on suitable land.</li>
          <li>Neglect of conservation leads to erosion and poor fertility.</li>
          <li>Rehabilitation takes up to 18 months.</li>
          <li>Climate needs: 2500–3000 mm rain, 19–25°C, pH 4.5–5.5.</li>
        </ul>
      </section>

      <section>
        <h2>Choosing the Right Land for Tea</h2>
        <p><strong>Suitable:</strong> Gentle slopes, deep well-drained soils, low rockiness.</p>
        <p><strong>Avoid:</strong> Shallow, rocky, poorly drained areas.</p>
      </section>

      <section>
  <h2>Preparing the Land for Replanting</h2>

  <div className="step">
    <div className="step-number">1</div>
    <div className="step-content">
      <h4>Shade Tree Removal</h4>
      <p>Ring-bark shade trees 2 years before cutting to dry them before removal.</p>
    </div>
  </div>

  <div className="step">
    <div className="step-number">2</div>
    <div className="step-content">
      <h4>Poria Disease Handling</h4>
      <p>Uproot and burn infected roots to prevent disease spread.</p>
    </div>
  </div>

  <div className="step">
    <div className="step-number">3</div>
    <div className="step-content">
      <h4>Vegetation Removal</h4>
      <p>Clear plants, apply dolomite, and start from the upper slope to reduce erosion.</p>
    </div>
  </div>
</section>

      <section>
        <h2>Common Soil Erosion Issues</h2>
        <ul>
          <li>High erosion risk on steep slopes.</li>
          <li>Loss of topsoil over decades.</li>
          <li>Scraper weeding and slope planting worsen erosion.</li>
        </ul>
      </section>

      <section>
        <h2>Preventing Soil Loss</h2>
        <h3>General Tips</h3>
        <ul>
          <li>Avoid land prep during rain.</li>
          <li>Don’t clear entire field at once.</li>
        </ul>
        <h3>Mechanical</h3>
        <ul>
          <li>Lateral drains (45x45 cm, 6–12 m apart).</li>
          <li>Leader drains (stone-lined).</li>
        </ul>
        <h3>Biological</h3>
        <ul>
          <li>Vetiver or Love Grass along drains.</li>
        </ul>
        <h3>Agronomic</h3>
        <ul>
          <li>Cover crops, mulching, organic matter maintenance.</li>
        </ul>
      </section>

      <section>
        <h2>Improving Sick or Degraded Soil</h2>
        <p>Grow rehabilitation grasses for 18 months to restore fertility and structure.</p>
      </section>

      <section>
        <h2>Mana and Guatemala Grasses</h2>
        <ul>
          <li>Mana — best in low country, controls nematodes.</li>
          <li>Guatemala — high biomass, plant along contour lines.</li>
        </ul>
      </section>

      <footer className="lp-summary">
        <h3>Key Takeaways</h3>
        <ul>
          <li>Select and prepare land carefully.</li>
          <li>Control erosion with conservation methods.</li>
          <li>Use grasses for soil rehabilitation.</li>
        </ul>
      </footer>

      <div className="lp-navigation">
      <Link to="/farmer-guide" className="nav-btn back-btn">⬅ Back to Farmer Guide</Link>
      <Link to="/tea-nursery" className="nav-btn next-btn">Next ➡</Link>
      </div>
    </div>
  );
}