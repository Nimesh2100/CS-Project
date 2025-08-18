// src/pages/TeaNursery.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./GuideLine.css";

// Optional sample images
import img1 from "../assets/farmer-guide/nursery/img1.jpg";
import img2 from "../assets/farmer-guide/nursery/img2.jpg";


export default function TeaNursery() {
  return (
    <div className="guide-page">
      <header className="guide-header">
        <h1>Tea Nursery</h1>
        <p>
          A healthy nursery is the foundation of a productive tea field.Proper nursery care ensures disease-free and vigorous plants for replanting.
        </p>
      </header>

      {/* ADD two images below title */}
              <div className="guide-images">
                <img src={img1} alt="mother nursery" />
                <img src={img2} alt="nursery plants" />
              </div>

        <section> 
            <div className="guide-step">
                <div className="guide-number">1</div>
                <div className="guide-content">
                <h2>Select Healthy Mother Plants</h2>
                <p>Take semi-hardwood cuttings only from high-yielding and disease-free tea bushes. Choose plants that are already known to produce good flush and vigor. Avoid old or stunted shoots.</p>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-number">2</div>
                <div className="guide-content">
                <h2>Prepare Soil Media for Polybags</h2>
                <p>Use a mix of 2 parts topsoil + 1 part sand + 1 part compost. Check soil pH between 5.0 and 5.5. Fill into perforated 7”x4” black polybags or raised nursery beds.</p>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-number">3</div>
                <div className="guide-content">
                <h2>Insert Cuttings</h2>
                <p>Insert cuttings 2–3 cm deep and lightly press around the base. Use rooting hormone (optional) to increase success rate. Keep spacing in beds or 1 cutting per polybag.</p>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-number">4</div>
                <div className="guide-content">
                <h2>Provide Shade and Regular Watering</h2>
                <p>Provide 50–60% shade using shade net or dry coconut/palm leaves. Water regularly but avoid overwatering. Prevent damping-off disease by ensuring good drainage and applying copper-based fungicide if needed.</p>
                </div>
            </div>
        </section>

        <section>
            <div className="guide-step">
                <div className="guide-number">5</div>
                <div className="guide-content">
                <h2>Hardening Before Transplanting</h2>
                <p>Before shifting to the field, gradually expose nursery plants to sunlight for 10–15 days. Reduce watering gradually and remove shade nets over time. Transplant to the field after 4–5 months of growth when seedlings have 5 to 6 leaves.</p>
                </div>
            </div>
        </section>

        <footer className="guide-summary">
                <h3>Key Takeaways</h3>
                <ul>
                  <li>Avoid using cuttings from aged or diseased tea bushes.</li>
                  <li>Always check soil moisture — too much water causes rot.</li>
                  <li>Use fungicide if damping-off disease appears on seedlings.</li>
                </ul>
              </footer>
        
              <div className="lp-navigation">
              <Link to="/land-preparation" className="nav-btn back-btn">⬅ Back to Previous</Link>
              <Link to="/tea-pruning" className="nav-btn next-btn">Next ➡</Link>
              </div>
            </div>
          );
        }