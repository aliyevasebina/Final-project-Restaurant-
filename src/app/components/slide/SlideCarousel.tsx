"use client";

import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./slideCarousel.css";
import Image from "next/image";

const Slide = () => {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <section className="hero-section">
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">

          <div className="carousel-item active" style={{ position: "relative", width: "100%", height: "500px" }}>
            <Image
              src="/assets/images/herro-slide-1.jpg"
              alt="Slide 1"
              fill
              style={{ objectFit: "cover" }}
            />
            <div className="carousel-overlay">
              <div className="carousel-content">
                <h1>Welcome to Our Restaurant</h1>
                <p>Bring your loved ones for our Family Feast Special! Enjoy a complimentary dessert for tables of four or more. Book now and make memories over a delicious meal!</p>
                <button>Book a Table</button>
              </div>
            </div>
          </div>

          <div className="carousel-item" style={{ position: "relative", width: "100%", height: "500px" }}>
            <Image
              src="/assets/images/herro-slide2.jpg"
              alt="Slide 2"
              fill
              style={{ objectFit: "cover" }}
            />
            <div className="carousel-overlay">
              <div className="carousel-content">
                <h1>Fresh Ingredients Every Day</h1>
                <p>Take a break with our Weekday Lunch Delight! Enjoy a two-course meal at a special price, Monday to Friday, 11 AM to 3 PM. Treat yourself to a delightful lunch today!</p>
                <button>Book a Table</button>
              </div>
            </div>
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </section>
  );
};

export default Slide;
