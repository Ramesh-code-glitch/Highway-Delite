import React, { useState } from "react";
import "./Checkout.css";
import { Link } from "react-router-dom";


export default function Checkout() {
  const [promoCode, setPromoCode] = useState("");

  return (
    <div className="checkout-page">
      <header className="checkout-header">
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

      <div className="checkout-container">
        <div className="checkout-form">
          <h3>Checkout</h3>
          <div className="form-row">
            <input type="text" placeholder="Your name" />
            <input type="email" placeholder="Your email" />
          </div>
          <div className="promo-row">
            <input
              type="text"
              placeholder="Promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
            <button>Apply</button>
          </div>
          <label className="terms">
            <input type="checkbox" /> I agree to the terms and safety policy
          </label>
        </div>

        <div className="checkout-summary">
          <div className="summary-item">
            <span>Experience</span>
            <span>Kayaking</span>
          </div>
          <div className="summary-item">
            <span>Date</span>
            <span>2025-10-22</span>
          </div>
          <div className="summary-item">
            <span>Time</span>
            <span>08:00 am</span>
          </div>
          <div className="summary-item">
            <span>Qty</span>
            <span>1</span>
          </div>
          <div className="summary-item">
            <span>Subtotal</span>
            <span>₹999</span>
          </div>
          <div className="summary-item">
            <span>Taxes</span>
            <span>₹59</span>
          </div>
          <hr />
          <div className="summary-total">
            <span>Total</span>
            <span>₹958</span>
          </div>
          <Link to = "/Confirmation"><button className="pay-btn">Pay and Confirm</button></Link>
        </div>
      </div>
    </div>
  );
}
