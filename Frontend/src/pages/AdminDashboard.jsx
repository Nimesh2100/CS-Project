// src/pages/AdminDashboard.jsx
import React from "react";
<<<<<<< HEAD
import { Link } from "react-router-dom";
=======
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
import teaImage from "../assets/back2.jpg";
import cropImage from "../assets/back3.jpg";
import userImage from "../assets/back.jpg"; // Or use a different admin-related image
import "./AdminDashboard.css";

<<<<<<< HEAD

const AdminDashboard = () => {
  
  const adminTiles = [
=======
const adminTiles = [
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
  {
    img: teaImage,
    title: "Tea Varieties",
    desc: "Add or update tea varieties for different zones.",
<<<<<<< HEAD
    link: "/adminteavar",
=======
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
  },
  {
    img: cropImage,
    title: "Crop Care",
    desc: "Manage crop care instructions and pest control updates.",
<<<<<<< HEAD
    link: "/admincrop-care",
=======
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
  },
  {
    img: userImage,
    title: "User Management",
    desc: "View or delete user accounts and permissions.",
  },
];

<<<<<<< HEAD
=======
const AdminDashboard = () => {
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
  return (
    <div className="dashboard">
      <section className="featured-updates">
        <h2>Admin Dashboard</h2>
<<<<<<< HEAD
        
        <div className="updates-grid">
          {adminTiles.map((tile, i) => 
           tile.link ? (
            <Link to={tile.link} className="update-card" key={i}>
=======
        <div className="updates-grid">
          {adminTiles.map((tile, i) => (
            <div className="update-card" key={i}>
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
              <img src={tile.img} alt={tile.title} />
              <div className="update-info">
                <h3>{tile.title}</h3>
                <p>{tile.desc}</p>
              </div>
<<<<<<< HEAD
            </Link>
           ): (
              <div className="update-card" key={i}>
                <img src={tile.img} alt={tile.title} />
                <div className="update-info">
                  <h3>{tile.title}</h3>
                  <p>{tile.desc}</p>
                </div>
              </div>
            )
          )}
=======
            </div>
          ))}
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
        </div>
      </section>
    </div>
  );
};

<<<<<<< HEAD
export default AdminDashboard;
=======
export default AdminDashboard;
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
