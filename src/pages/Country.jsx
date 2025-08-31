import React, { useEffect, useState } from "react";

import { getCountries } from "../api/postApi";
import CountryCard from "../components/UI/CountryCard";

const Country = () => {
  const [country, setCountry] = useState([]);
  const [loading, setLoading] = useState(true);

  const getCountryData = async () => {
    try {
      const response = await getCountries();
      setCountry(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  // console.log(country);

  useEffect(() => {
    getCountryData();
  }, []);

  if (loading)
    return (
      <p style={{ textAlign: "center", color: "white", fontSize: "2rem" }}>
        Loading all countries...
      </p>
    );

  return (
    <>
      <div className="container">
        <section className="country-section">
          {country.map((country) => (
            <CountryCard key={country.id} country={country} />
          ))}
        </section>
      </div>
    </>
  );
};

export default Country;
