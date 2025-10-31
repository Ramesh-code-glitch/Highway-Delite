import React from "react";
import "./Confirmation.css";
import { Link } from "react-router-dom";
 

export default function Confirmation() {
  return (
    <div className="confirmation-page">
      <header className="confirmation-header">
        <div className="logo">
          <Link to="/" className="logo">
          <img className="logo_img" src="/public/highway .png" alt="Logo" />
        </Link>
        </div>
        <div className="search-bar">
          <input type="text" placeholder="Search" />
          <button>Search</button>
        </div>
      </header>

      <div className="confirmation-content">
        <div className="checkmark">✓</div>
        <h2>Booking Confirmed</h2>
        <p className="ref-id">Ref ID: HUF56&SO</p>
        <Link to = "/"><button className="home-btn">Back to Home</button></Link>
      </div>
    </div>
  );
}
