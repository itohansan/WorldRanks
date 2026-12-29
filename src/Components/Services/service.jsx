import axios from "axios";

// Country data lives in public/data/countries.json, so the app needs no API key
// and keeps working if an outside API changes. Sources are listed in the README.
let request;

// Load the file once and share it between pages.
const loadCountries = () => {
  if (!request) {
    request = axios.get("/data/countries.json").catch((error) => {
      request = undefined; // let the next call try again
      throw error;
    });
  }
  return request;
};

// For the list view.
export const getService = () => loadCountries();

// For the detail view.
export async function getCountryDetails(countryCode) {
  const { data } = await loadCountries();
  const country = data.find((item) => item.cca3 === countryCode);
  if (!country) throw new Error(`No country with code ${countryCode}`);
  return { data: country };
}
