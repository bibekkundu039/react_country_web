import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

//HTTP GET Request
export const getCountries = () => {
  return api.get(
    "/all?fields=name,flags,population,region,subregion,capital,tld,currencies,languages,borders"
  );
};

//HTTP GET Request
export const getCountryDetails = (countryCapital) => {
  return api.get(
    `/capital/${countryCapital}?fields=name,flags,population,region,subregion,capital,tld,currencies,languages,borders`
  );
};
