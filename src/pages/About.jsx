import React from "react";
import AboutCard from "../components/UI/AboutCard";
import countryData from "../api/countryData.json";

const About = () => {
  return (
    <>
      <div className="container">
        <section className="about-section">
          <div className="about-header">
            <h1>
              Here is the interesting facts
              <br /> we're proud of
            </h1>
          </div>
          <div className="about-content">
            {countryData.map((country) => (
              <AboutCard key={country.id} country={country} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
