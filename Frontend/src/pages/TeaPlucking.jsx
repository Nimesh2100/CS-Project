// src/pages/TeaPlucking.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./GuideLine.css";  

import img1 from "../assets/farmer-guide/plucking/img1.jpg";
import img2 from "../assets/farmer-guide/plucking/img2.jpg";

export default function TeaPlucking() {
  return (
    <div className="guide-page">
      <header className="guide-header">
        <h1>Tea Plucking</h1>
        <p>
          Proper plucking ensures the best shoot quality, maintains bush health, and improves tea cup value.
          This section provides a detailed guide on correct plucking practices in tea plantations.
        </p>
      </header>

      {/* ADD two images below title */}
              <div className="guide-images">
                  <img src={img1} alt="tea plucking" />
                  <img src={img2} alt="tea plucking machine" />
              </div>

    <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Importance of Proper Plucking</h2>
                <ul>
                <li>Plucking stimulates new shoot growth and maintains the continuous flush cycle.</li>
                <li>It helps develop a uniform plucking surface (“plucking table”), which is essential for efficient harvesting.</li>
                <li>Affects the quality of made tea and overall yield – improper plucking leads to poor-quality leaf and reduced income.</li>
                <li>Removes overgrown coarse leaves which otherwise divert nutrients from quality flush.</li>
                </ul>
            </div>
        </div>
      </section>

      <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Standard Plucking Method (Two Leaves and a Bud)</h2>
                <p>
                The standard pluck is “two leaves and a bud,” which ensures high-quality leaf for manufacture.
                The apical bud and the two adjacent leaves have the most chemical compounds needed for flavor and aroma.
                Plucking below that point results in tougher leaves with lower quality, while plucking immature buds may reduce overall yield.
                </p>
                <p>
                The plucking point should be identified by gently bending the stem—only when it snaps easily is it suitable for plucking.
                Workers should avoid tearing or damaging adjacent shoots.
                </p>
            </div>
        </div>
      </section>

      <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Plucking Frequency</h2>
                <p>
                    The interval depends on shoot growth rate, which varies with climate, altitude, and variety.
                    Generally, plucking is done every 7–14 days in most regions.
                </p>
                <ul>
                    <li>Frequent plucking gives finer leaf but requires more labor (short cycle plucking: 5–7 days).</li>
                    <li>Less frequent plucking (long cycle: 10–14 days) yields heavier foliage but coarser leaves with lower quality.</li>
                </ul>
                <p>
                    Shoot height monitoring helps maintain consistent intervals. Avoid skipping rounds as it leads to overgrown coarser leaves (“banji” shoots).
                </p>
            </div>
        </div>
      </section>

      <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Handling and Collection of Leaves</h2>
                <p>
                    Plucked leaves should be placed gently into clean, breathable containers or baskets. Baskets lined with tea shoots or cloth prevent bruising.
                </p>
                <ul>
                    <li>Never compress or stamp down leaves in the basket, as this causes bruising which starts fermentation early.</li>
                    <li>Keep the plucked leaf shaded in the field to avoid sun scorch.</li>
                    <li>Leaves should be taken to the factory for processing as soon as possible, ideally within 2–3 hours.</li>
                </ul>
            </div>
        </div>
      </section>

      <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Transport and Preservation of Freshness</h2>
                <ul>
                    <li>Use clean sacks or ventilated containers for transport.</li>
                    <li>Avoid excessive heat inside transport vehicles.</li>
                    <li>Do not store green leaf overnight — processing should begin promptly.</li>
                </ul>
            </div>
        </div>
      </section>

      <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Common Mistakes to Avoid</h2>
                <ul>
                    <li>Plucking too deep (including third or fourth leaf) — leads to coarse, poor-quality tea.</li>
                    <li>Plucking immature shoots — lowers yield.</li>
                    <li>Poor handling of leaves, causing contamination or bruising.</li>
                    <li>Irregular plucking intervals — leads to uneven bushes and reduced consistency.</li>
                </ul>
            </div>
        </div>
      </section>

      <section>
        <div className="guide-step">
            <div className="guide-content">
                <h2>Best Practices & Recommendations</h2>
                <ul>
                    <li>Ensure plucking table height is even and within comfortable reach of workers.</li>
                    <li>Maintain hygiene — workers should wash hands and keep equipment clean.</li>
                    <li>Use sharp fingers or shears to prevent tearing.</li>
                    <li>Provide proper training to pluckers on leaf standards and crop protection.</li>
                </ul>
            </div>
        </div>
      </section>

      <footer className="guide-summary">
         <h3>Key Takeaways</h3>
         <ul>
            <li>Collect plucked leaves into shaded, airy containers.</li>
            <li>Process leaf within a few hours to preserve quality.</li>
            <li>Monitor seasonal flush cycles and adjust plucking schedule accordingly.</li>
        </ul>
     </footer>

     <div className="lp-navigation">
        <Link to="/tea-pruning" className="nav-btn back-btn">⬅ Back to Previous</Link>
        <Link to="/farmer-guide" className="nav-btn next-btn">Back to Farmer Guide ➡</Link>
    </div>
</div>
);
}
