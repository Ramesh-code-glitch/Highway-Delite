import React, { useState } from "react";
import "./KayakingBooking.css";
import { Link } from "react-router-dom";

function booking () {
  const [search, setSearch] = useState("");
   
  const [selectedDate, setSelectedDate] = useState("Oct 22");
  const [selectedTime, setSelectedTime] = useState("");
  const [quantity, setQuantity] = useState(1);

  const basePrice = 999;
  const tax = 59;
  const subtotal = basePrice * quantity;
  const total = subtotal - tax; // shown as ₹958 in UI

  const dates = ["Oct 22", "Oct 23", "Oct 24", "Oct 25", "Oct 26"];
  const times = [
    { label: "07:00 am", status: "left" },
    { label: "09:00 am", status: "left" },
    { label: "11:00 am", status: "left" },
    { label: "1:00 pm", status: "sold" },
  ];

 
  return (
    <div className="booking-page">
      <header className="booking-header">
        <Link to="/" className="logo">
                  <img className="logo_img" src="/public/highway .png" alt="Logo" />
                </Link>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>
      </header>

      <main className="booking-container">
        {/* Left Section */}
        <div className="details-section">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
            alt="Kayaking"
            className="activity-image"
          />

          <h2>Kayaking</h2>
          <p className="desc">
            Curated small-group experience. Certified guide. Safety first with
            gear included. Helmet and Life jackets along with an expert will
            accompany in kayaking.
          </p>

          <div className="date-time-section">
            <h4>Choose date</h4>
            <div className="date-options">
              {dates.map((date) => (
                <button
                  key={date}
                  className={`date-btn ${
                    selectedDate === date ? "active" : ""
                  }`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>

            <h4>Choose time</h4>
            <div className="time-options">
              {times.map((t) => (
                <button
                  key={t.label}
                  className={`time-btn ${
                    selectedTime === t.label ? "active" : ""
                  } ${t.status === "sold" ? "sold" : ""}`}
                  disabled={t.status === "sold"}
                  onClick={() => setSelectedTime(t.label)}
                >
                  {t.label}
                  {t.status === "sold" ? " (Sold out)" : " 4 left"}
                </button>
              ))}
            </div>
            <p className="timezone">All times are in IST (GMT +5:30)</p>
          </div>

          <div className="about">
            <h4>About</h4>
            <p>Scenic routes, trained guides, and safety briefing. Minimum age 10.</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="summary-card">
          <p>
            Starts at <span className="price">₹{basePrice}</span>
          </p>

          <div className="quantity-control">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              −
            </button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>＋</button>
          </div>

          <div className="price-details">
            <p>
              Subtotal <span>₹{subtotal}</span>
            </p>
            <p>
              Taxes <span>₹{tax}</span>
            </p>
          </div>

          <hr />
          <h3>
            Total <span>₹{total}</span>
          </h3>
          <Link to ="/Checkout">
          <button className="confirm-btn">Confirm</button>
          </Link>
          
        </div>
      </main>
    </div>
  );
};

export default  booking;
