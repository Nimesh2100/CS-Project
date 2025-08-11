import React, { useState } from "react";
import "./AdminAddTeaVariety.css";
import teaWorkerImg from "../assets/tea-worker2.jpg";

const AdminAddTeaVariety = () => {
  const [formData, setFormData] = useState({
    tea_variety_name: "",
    water_managment: "",
    fertilizer: "",
    wind: "",
    plucking: "",
    temperature_range: "",
    rainfall_range: "",
    formative_purning: "",
    planting: "",
    tea_variety_pic: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare FormData for file upload
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      const res = await fetch("http://localhost:3000/api/tea-variety", {
        method: "POST",
        body: data,
      });
      
      alert(data.message);

      if (res.ok) {
        setFormData({
          tea_variety_name: "",
          water_managment: "",
          fertilizer: "",
          wind: "",
          plucking: "",
          temperature_range: "",
          rainfall_range: "",
          formative_purning: "",
          planting: "",
          tea_variety_pic: null,
        });
      } else {
        alert("Failed to add tea variety.");
      }
    } catch (err) {
      console.error(err);
      alert("Error while adding tea variety.");
    }

  };

  return (
    <div className="add-tea-container">
      <div className="image-section">
        <img src={teaWorkerImg} alt="Tea Worker" />
      </div>

      <form className="form-section" onSubmit={handleSubmit}>
        <h2>Add Tea Variety</h2>

        <div className="form-group">
          <label>Name - Variety</label>
          <input
            type="text"
            name="tea_variety_name"
            value={formData.tea_variety_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Water Management</label>
          <textarea
            name="water_managment"
            rows="2"
            value={formData.water_managment}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Fertilizer</label>
          <textarea
            name="fertilizer"
            rows="2"
            value={formData.fertilizer}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Wind</label>
          <textarea
            name="wind"
            rows="2"
            value={formData.wind}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Plucking</label>
          <textarea
            name="plucking"
            rows="2"
            value={formData.plucking}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Temperature Range</label>
          <input
            type="text"
            name="temperature_range"
            value={formData.temperature_range}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Rainfall Range</label>
          <input
            type="text"
            name="rainfall_range"
            value={formData.rainfall_range}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Formative Purning</label>
          <textarea
            name="formative_purning"
            rows="2"
            value={formData.formative_purning}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Planting</label>
          <textarea
            name="planting"
            rows="2"
            value={formData.planting}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Upload Photo</label>
          <input
            type="file"
            name="tea_variety_pic"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </div>

        <div className="button-wrapper">
          <button type="submit" className="add-button">
            Add Tea
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminAddTeaVariety;
