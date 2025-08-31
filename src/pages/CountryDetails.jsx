import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCountryDetails } from "../api/postApi";

const CountryDetails = () => {
  const { countryCapital } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const countryDetailsData = async (capital) => {
    try {
      const response = await getCountryDetails(capital);
      if (response.data && response.data.length > 0) {
        setCountry(response.data[0]);
      } else {
        setError("No country details found");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch country details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (countryCapital) {
      countryDetailsData(countryCapital);
    }
  }, [countryCapital]);

  if (loading)
    return (
      <p style={{ textAlign: "center", color: "white", fontSize: "2rem" }}>
        Loading country details...
      </p>
    );
  if (error) return <p>{error}</p>;
  if (!country) return <p>No data available</p>;

  console.log("Country capital:", countryCapital);
  console.log(country);

  return (
    <div className="container">
      <section className="country-details-section">
        <div className="country-image">
          <img
            src={country.flags?.png}
            alt={country.name?.common || "Country flag"}
          />
        </div>
        <div className="country-info">
          <p className="card-title">{country.name?.common}</p>
          <p className="card-text">
            Capital: <span>{country.capital?.[0] || "N/A"}</span>
          </p>
          <p className="card-text">
            Population: <span>{country.population?.toLocaleString()}</span>
          </p>
          <p className="card-text">
            Languages:{" "}
            <span>
              {Object.values(country.languages)
                .map((language) => `${language}`)
                .join(", ")}
            </span>
          </p>
          <p className="card-text">
            Currencies:{" "}
            <span>
              {Object.values(country.currencies)
                .map((currency) => `${currency.name} (${currency.symbol})`)
                .join(", ")}
            </span>
          </p>
          <button className="back-button" onClick={() => navigate(-1)}>
            Go Back
          </button>
        </div>
      </section>
    </div>
  );
};

export default CountryDetails;
