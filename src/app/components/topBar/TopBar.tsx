"use client";

import { useEffect, useState } from "react";
import "./TopBar.css";

const TopBar = () => {
  const [scroll, setSroll] = useState(0);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setSroll(window.scrollY);
    });
    return () => {
      window.removeEventListener("scroll", () => {
        setSroll(window.scrollY);
      });
    };
  }, [scroll]);

  return (
    <div
      id="topbar"
      className={`d-flex align-items-center fixed-top ${
        scroll > 100 ? "topbar-scrolled" : undefined
      }`}
    >
      <div className="container d-flex justify-content-center justify-content-md-between">
        <div className="contanct-info d-flex  aling-items-center">
          <i className="bi bi-phone d-flex  aling-items-center">
            <span>+ 1 5589 55488 55 </span>
          </i>
          <i className="bi bi-clock d-flex  aling-items-center ms-4 ">
            <span>Mon-Sat: 11AM -23PM</span>
          </i>
        </div>
        <div className="languages d-none d-md-flex aling-items-center">
          <ul>
            <li>EN</li>
            <li>
              <a href="#"> RUS</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
