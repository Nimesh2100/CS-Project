import React from "react";
import "./FarmerGuideH.css";

import landImg from "../assets/farmer-guide/land.jpg";
import nurseryImg from "../assets/farmer-guide/nursery.jpg";
import pruningImg from "../assets/farmer-guide/pruning.jpg";
import pluckingImg from "../assets/farmer-guide/plucking.jpg";



const guideSteps = [
  {
    name: "Land Preparation & Soil Rehabilitation",
    image: landImg,
    description:
      "Proper land preparation is the foundation of a successful tea plantation. It involves selecting suitable land, removing old vegetation, managing diseases, improving soil structure, and implementing drainage and conservation measures. By rehabilitating the soil with grasses and organic matter for up to 18 months, growers can restore fertility and prevent erosion. A well-prepared and stabilized land ensures healthy tea growth, higher yields, and long-term sustainability."
  },
  {
    name: "Tea Nursery",
    image: nurseryImg,
    description:
      "A well-managed tea nursery provides strong, healthy seedlings that determine the future productivity of the plantation. By selecting disease-free mother plants, using a proper soil mix, giving shade and adequate water, and gradually hardening seedlings before transplanting, farmers can ensure high survival and vigorous growth in the field. A successful nursery is the first step toward a successful tea crop."
  },
  {
    name: "Tea Pruning",
    image: pruningImg,
    description:
      "Pruning is essential to renew tea bushes, encourage uniform shoot growth and maintain a balanced plucking table. By cutting back old wood, removing diseased branches, and shaping the plant, pruning improves yield and quality of harvestable shoots. With proper tools and aftercare, it helps maintain plant health and extends the productive lifespan of the tea bush."
  },
  {
    name: "Tea Plucking",
    image: pluckingImg,
    description:
      "Proper tea plucking ensures high-quality leaf, consistent yield and healthy bushes. By harvesting only two leaves and a bud at the right interval, and handling the leaf carefully, growers preserve the flavor, aroma and value of the final tea. Careful plucking and timely transportation of green leaf are key to both quality and profitability in tea cultivation."
  }
  
];

const FarmerGuideH = () => {
  return (
    <div className="guideSteps">
      <h2>Your Tea Journey Starts Here</h2>
      <div className="guide-cards">
        {guideSteps.map((guide, index) => (
          <div className="guide-card" key={index}>
            <img src={guide.image} alt={guide.name} />
            <h3>{guide.name}</h3>
            <p>{guide.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FarmerGuideH;