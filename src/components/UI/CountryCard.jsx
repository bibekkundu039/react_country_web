import React, { use } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const CountryCard = ({ country }) => {
  const navigate = useNavigate();
  const countryName = country.name.common;
  const flag = country.flags.png;

  const handleCountryDetails = (cCapital) => {
    navigate(`/country/${cCapital}`);
  };

  return (
    <>
      <div className="about-card bg-blue-box">
        <div className="card-image">
          <img src={flag} alt={countryName} />
        </div>
        <p className="card-title">{countryName}</p>
        <p className="card-text">
          capital: <span>{country.capital}</span>
        </p>
        <p className="card-text">
          Population: <span>{country.population}</span>
        </p>
        <p className="card-text">
          Currency:{" "}
          <span>
            {Object.values(country.currencies)
              .map((currency) => `${currency.name} (${currency.symbol})`)
              .join(", ")}
          </span>
        </p>
        <button
          className="card-button"
          onClick={() => handleCountryDetails(country.capital)}>
          View Details <FaLongArrowAltRight />
        </button>
      </div>
    </>
  );
};

export default CountryCard;
