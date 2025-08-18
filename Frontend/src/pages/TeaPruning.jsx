// src/pages/TeaPruning.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./GuideLine.css";  

// Optional sample images
import img1 from "../assets/farmer-guide/pruning/img1.jpg";
import img2 from "../assets/farmer-guide/pruning/img2.jpg";

export default function TeaPruning() {
  return (
    <div className="guide-page">
      <header className="guide-header">
        <h1>Tea Pruning</h1>
        <p>
          Pruning is essential to renew tea bushes, maintain plucking height,and promote uniform new shoot development.
        </p>
      </header>

      {/* Add two images below title */}
        <div className="guide-images">
            <img src={img1} alt="tea pruning" />
            <img src={img2} alt="tea pruning" />
        </div>

        <section> 
            <div className="guide-step">
                <div className="guide-content">
                <h2>Purpose of Pruning</h2>
                    <ul>
                        <li>Tea bushes naturally grow tall and woody with age. Without pruning, they become unmanageable and produce fewer shoots.</li>
                        <li>Pruning helps to maintain a low, flat "plucking table" that workers can harvest easily.</li>
                        <li>It removes dead, diseased or weak wood and encourages fresh shoots and branching.</li>
                        <li>By removing old wood, pruning triggers the plant to produce healthier, more productive lateral branches.</li>
                        <li>The ultimate goal is to improve yield, maintain uniform bush shape and extend the productive life of the tea plant.</li>
                        </ul>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-content">
                <h2>Correct Cutting Height</h2>
                <p>Pruning height depends on bush age and previous cuts. Light pruning (45–60 cm) suits young or high-yield bushes, medium (30–45 cm) for tall or poorly shaped bushes, and heavy pruning (15–20 cm) for old or unproductive ones. Uniform height ensures even regrowth, and slanted cuts prevent water accumulation and rot.</p>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-content">
                <h2>Remove Dead and Diseased Branches</h2>
                <p>Remove all dead, infested, or crossed branches. This improves air circulation inside the bush and reduces pests and diseases.</p>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-content">
                <h2>Use Proper Tools & Technique</h2>
                    <ul>
                        <li>Skiffing: Very light trimming mainly to maintain the plucking surface.</li>
                        <li>Medium pruning: Removing more wood to reshape the bush but retaining main frame.</li>
                        <li>Heavy / Rejuvenation pruning: Cutting back near the ground to rejuvenate old bushes.</li>
                        <li>Tools: Use clean, sharp shears or pruning knives to get a clean cut. Tools should be disinfected to avoid disease.</li>
                        <li>Large cut surfaces can be treated with a fungicide paste to prevent infection.</li>
                        <li>It is normally done during dry weather to reduce risk of fungus.</li>
                    </ul>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-content">
                <h2>Aftercare: Fertilizer & Water</h2>
                <p>After pruning, provide light fertilizer and ensure soil moisture to support new shoots. Remove upward-growing suckers, monitor for pests and diseases, and train branches for a proper plucking table. Prune only during the dry, non-harvest season.</p>
                </div>
            </div>
        </section>

        <footer className="guide-summary">
                        <h3>Key Takeaways</h3>
                        <ul>
                          <li>Prune during dry weather to avoid fungal infection.</li>
                          <li>Do not prune during flushing season.</li>
                          <li>Apply a sealant paste or copper fungicide on large cuts.</li>
                        </ul>
                      </footer>
                
                      <div className="lp-navigation">
                      <Link to="/tea-nursery" className="nav-btn back-btn">⬅ Back to Previous</Link>
                      <Link to="/tea-plucking" className="nav-btn next-btn">Next ➡</Link>
                      </div>
                    </div>
                  );
                }