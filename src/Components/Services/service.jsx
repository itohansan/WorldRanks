// import axios from "axios";

// const URL = "https://restcountries.com/v3.1";

// export const getService = () => {
//   return axios.get(`${URL}/all`);
// };

// export function getCountryDetails(countryCode) {
//   return axios.get(`${URL}/alpha/${countryCode}`);
// }

// Fetch all countries with specific fields
import axios from "axios";

const URL = "https://restcountries.com/v3.1";

// For list view: ≤10 fields
export const getService = () => {
  return axios.get(
    `${URL}/all?fields=name,cca3,flags,population,area,region,independent,borders`
  );
};

// For detail view: you can request more fields here if allowed
export function getCountryDetails(countryCode) {
  return axios.get(
    `${URL}/alpha/${countryCode}?fields=name,cca3,flags,population,area,region,subregion,capital,languages,currencies,borders,continents`
  );
}
