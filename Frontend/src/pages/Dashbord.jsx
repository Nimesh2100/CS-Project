import React from "react";
import { Link } from "react-router-dom"; // ✅ Enables client-side navigation
import back1 from "../assets/back.jpg";
import ActivityCalander from "../assets/ActivityCalander.PNG";
import TeaVarities from "../assets/TeaVarities.PNG";
import CropCare from "../assets/CropCare.jpg";
import FarmerGuideline from "../assets/FarmerGuideline.jpg";
import "./Dashbord.css";

const Dashboard = () => {
  // ✅ Define updates as an array of tile content
  const updates = [
    {
      img: back1,
      title: "Add Tea State",
      desc: "Join us on July 20 for our annual festival.",
      link: "/add-farm", // ✅ Navigates to AddFarm page
    },
    {
      img: back1,
      title: "View State Details",
      desc: "Join us on July 20 for our annual festival.",
      link: "/view-farm", // ✅ Optional: add path when route is ready
    },
    {
      img: ActivityCalander,
      title: "Activity Calendar",
      desc: "Step-by-step cultivative process",
      link: "/activity", // ✅ Navigates to Activity Calendar page
    },
    {
      img: TeaVarities,
      title: "Tea Varieties",
      desc: "Learn about organic techniques on Aug 5.",
      link: "/tea-varieties", // ✅ Navigates to tea varieties page
    },
    {
      img: CropCare,
      title: "Crop Care",
      desc: "Interactive session on pest control, Sep 10.",
      link: "/cropcare", // ✅ Navigates to crop care page
    },

    {
      img: FarmerGuideline,
      title: "Farmer Guideline",
      desc: "Step-by-step farming practices and techniques.",
      link: "/farmer-guide", // ✅ Navigates to farmer guideline page
    },


   

  ];

  return (
    <div className="dashboard">
      {/* ✅ Title Section */}
      <section className="featured-updates">
        <h2>Featured Updates</h2>

        {/* ✅ Grid displaying cards */}
        <div className="updates-grid">
          {updates.map((u, i) =>
            u.link ? (
              // ✅ If a link is provided, use <Link> for navigation
              <Link to={u.link} className="update-card" key={i}>
                <img src={u.img} alt={u.title} />
                <div className="update-info">
                  <h3>{u.title}</h3>
                  <p>{u.desc}</p>
                </div>
              </Link>
            ) : (
              // ✅ Fallback: static card if no link is available
              <div className="update-card" key={i}>
                <img src={u.img} alt={u.title} />
                <div className="update-info">
                  <h3>{u.title}</h3>
                  <p>{u.desc}</p>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
