import React, { useState } from "react";
import "./Experiences.css";
import { Link } from "react-router-dom";


function Experiences() {
  const [search, setSearch] = useState("");

  const experiences = [
    { title: "Kayaking", location: "Udupi", price: 999, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"  },
    { title: "Nandi Hills Sunrise", location: "Bangalore", price: 899, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
    { title: "Coffee Trail", location: "Coorg", price: 1299, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
    { title: "Boat Cruise", location: "Sunderbans", price: 999, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { title: "Bunjee Jumping", location: "Manali", price: 999, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { title: "Nandi Hills Sunrise", location: "Bangalore", price: 899, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
     { title: "Bunjee Jumping", location: "Manali", price: 999, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
     { title: "Coffee Trail", location: "Coorg", price: 1299, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
     
  ];

  const filtered = experiences.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="experience-page">
      <div className="experience-header">
       <Link to="/" className="logo">
          <img className="logo_img" src="/public/highway .png" alt="Logo" />
        </Link>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search experiences"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>
      </div>

      <div className="cards">
        {filtered.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.title} />
            <div className="card-content">
              <div className="card-title">{item.title}</div>
              <div className="card-location">{item.location}</div>
              <div className="card-desc">
                Curated small-group experience. Certified guide. Safety first with gear included.
              </div>
              <div className="card-footer">
                <div className="price">From ₹{item.price}</div>
                <Link to ="/KayakingBooking"><button>View Details</button></Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experiences;
