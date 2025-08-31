import React from "react";

const AboutCard = ({ country }) => {
  return (
    <div className="about-card bg-blue-box">
      <p className="card-title">{country.countryName}</p>
      <p className="card-text">
        capital: <span>{country.capital}</span>
      </p>
      <p className="card-text">
        Population: <span>{country.population}</span>
      </p>
      <p className="card-text">
        Interesting Fact: <span>{country.interestingFact}</span>
      </p>
    </div>
  );
};

export default AboutCard;
