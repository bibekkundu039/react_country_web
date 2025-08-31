import React from "react";

import { NavLink } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Explore the World, One Country at a Time.
        </h1>
        <p className="hero-description">
          A React app that fetches data from the Rest Countries API and displays
          information about different countries.
        </p>
        <NavLink to={"/country"}>
          <button>
            Start Exploring <FaLongArrowAltRight />
          </button>
        </NavLink>
      </div>
      <div className="hero-image">
        <img src="/images/world.png" alt="Hero Image" />
      </div>
    </section>
  );
};

export default HeroSection;
