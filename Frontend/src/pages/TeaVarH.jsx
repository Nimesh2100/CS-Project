import React from "react";
import "./TeaVarH.css";

import Tea2023 from "../assets/Tea2023.jpg";
//import TRI4042 from "../assets/TRI4042.jpg";
//import TRI4049 from "../assets/TRI4049.jpg";
//import TRI2026 from "../assets/TRI2026.jpg";
//import TRI2027 from "../assets/TRI2027.jpg";

const teaVarieties = [
  {
    name: "TRI 2023",
    image: Tea2023,
    region: "WL1, WL2, IL1",
    description:
      "Developed for low elevation wet zones, this clone thrives in high humidity and strong sunlight, ideal for below 600 m altitude. Known for vigorous growth, tolerance to pests, and high yield under good shade and pruning conditions. Suitable for organic amendments and performs well with IPM-based pest control."
  },
  {
    name: "TRI 4042",
    image: Tea2023,
    region: "IU1, IU2",
    description:
      "A mid-elevation clone that produces bright liquoring teas with fine aroma. Performs well in moderate rainfall areas and adapts to sloping terrains with good drainage. Highly responsive to balanced fertilizer programs and frequent tipping."
  },
  {
    name: "TRI 4049",
    image: Tea2023,
    region: "UH1, UH2",
    description:
      "Cultivated at high elevations above 1,200 m, this variety produces premium-quality leaf with delicate flavor. Prefers cooler climates (15–22 °C) and well-drained loamy soils. Requires careful shade management and wind protection; sensitive to drought."
  },
  {
    name: "TRI 2026",
    image: Tea2023,
    region: "WL1, IL2, IU3",
    description:
      "Known for its wide adaptability across elevations and disease resistance, especially to blister blight. Performs consistently under moderate inputs, making it ideal for smallholder farms. Accepts both organic and inorganic fertilizer regimes."
  },
  {
    name: "TRI 2027 (VP)",
    image: Tea2023,
    region: "IU2, UH2",
    description:
      "A VP clone suitable for high-density planting; produces bold leaves and high yields. Strong resistance to root diseases; tolerant of cool and misty climates. Requires structured pruning and tipping schedules for quality maintenance."
  }
];

const TeaVarH = () => {
  return (
    <div className="tea-varieties">
      <h2>Popular Tea Varieties in Sri Lanka</h2>
      <div className="tea-cards">
        {teaVarieties.map((tea, index) => (
          <div className="tea-card" key={index}>
            <img src={tea.image} alt={tea.name} />
            <h3>{tea.name}</h3>
            <p><strong>Region:</strong> {tea.region}</p>
            <p>{tea.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeaVarH;
