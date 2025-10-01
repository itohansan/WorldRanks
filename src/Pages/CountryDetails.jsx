import Hero from "../Components/Hero";
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getCountryDetails } from "../Components/Services/service";
import axios from "axios";

const CountryDetails = () => {
  const { countryCode } = useParams();
  const [detail, setDetail] = useState({});
  const [neighborCountries, setNeighborCountries] = useState([]);
  const [touristImages, setTouristImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const apiKey = import.meta.env.VITE_PIXABAY_API_KEY;

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        // Fetch main country detail
        const res = await getCountryDetails(countryCode);
        const countryData = res.data || {};
        setDetail(countryData);

        // Fetch neighbor countries
        let neighbors = [];
        if (countryData.borders?.length) {
          neighbors = await Promise.all(
            countryData.borders.map(async (code) => {
              const nRes = await getCountryDetails(code);
              const nData = nRes.data;
              return {
                name: nData.name.common,
                flag: nData.flags.png,
                code: nData.cca3,
              };
            })
          );
          neighbors.sort((a, b) => a.name.localeCompare(b.name));
          setNeighborCountries(neighbors);
        }

        // Fetch tourist images
        if (countryData.name?.common) {
          const imgRes = await axios.get("https://pixabay.com/api/", {
            params: {
              key: apiKey,
              q: countryData.name.common,
              image_type: "photo",
              category: "places",
              per_page: 6,
            },
          });
          setTouristImages(imgRes.data.hits);
        }
      } catch (error) {
        console.error("Error fetching country data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [countryCode, apiKey]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#1B1D1F]">
        <div className="animate-spin rounded-full h-24 w-24 border-8 border-t-8 border-gray-200 border-t-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#1B1D1F]">
      <Hero title={detail?.name?.common || "Country Details"} />

      <div className="w-full">
        <div className="relative bottom-20 bg-[#1B1D1F] w-full sm:w-[640px] h-auto mx-auto pt-4 pb-14 border border-[#282B30] rounded-2xl">
          {/* Flag */}
          {detail.flags?.png && (
            <div className="absolute -top-14 left-1/2 transform -translate-x-1/2">
              <img
                className="rounded-2xl w-[8rem] h-[7rem] sm:w-[13rem] sm:h-[9rem]"
                src={detail.flags.png}
                alt={`${detail.name.common} Flag`}
              />
            </div>
          )}

          {/* Country Name */}
          <div className="flex flex-col justify-center items-center pb-3 mt-20 ">
            <h1 className="font-semibold text-[2rem] sm:text-3xl text-center">
              {detail.name?.common || "Unknown Country"}
            </h1>
            <p className="text-center sm:text-lg">
              {detail.name?.official || "Unknown Official Name"}
            </p>
          </div>

          {/* Population + Area */}
          <div className="flex flex-col sm:flex-row justify-between py-7 text-[10px] sm:text-base md:text-lg ">
            <div className="flex p-2 px-5 gap-4 mb-5 rounded-xl bg-[#282B30]">
              <p className="py-1 px-3 border-r border-[#1B1D1F] text-[0.875rem]">
                Population
              </p>
              <p className="py-1 px-3">
                {detail.population?.toLocaleString() || "N/A"}
              </p>
            </div>
            <div className="flex p-2 px-5 gap-4 mb-5 rounded-xl bg-[#282B30]">
              <p className="py-1 px-3 border-r border-[#1B1D1F] text-[0.875rem]">
                Area(km²)
              </p>
              <p className="py-1 px-3">
                {detail.area?.toLocaleString() || "N/A"}
              </p>
            </div>
          </div>

          {/* Other Details */}
          <div className="text-[0.875rem] text-[#D2D5DA]">
            {detail.capital && (
              <>
                <hr className="text-[#282B30]" />
                <div className="flex flex-row justify-between px-4 py-4">
                  <p>Capital</p>
                  <p>{detail.capital.join(", ") || "N/A"}</p>
                </div>
              </>
            )}
            {detail.subregion && (
              <>
                <hr className="text-[#282B30]" />
                <div className="flex flex-row justify-between px-4 py-4">
                  <p>Subregion</p>
                  <p>{detail.subregion}</p>
                </div>
              </>
            )}
            {detail.languages && (
              <>
                <hr className="text-[#282B30]" />
                <div className="flex flex-row justify-between px-4 py-4">
                  <p>Languages</p>
                  <p>{Object.values(detail.languages).join(", ")}</p>
                </div>
              </>
            )}
            {detail.currencies && (
              <>
                <hr className="text-[#282B30]" />
                <div className="flex flex-row justify-between px-4 py-4">
                  <p>Currencies</p>
                  <p>
                    {Object.values(detail.currencies)
                      .map((c) => c.name)
                      .join(", ")}
                  </p>
                </div>
              </>
            )}
            {detail.continents && (
              <>
                <hr className="text-[#282B30]" />
                <div className="flex flex-row justify-between px-4 py-4">
                  <p>Continent</p>
                  <p>{detail.continents.join(", ")}</p>
                </div>
              </>
            )}

            {/* Neighboring Countries */}
            {neighborCountries.length > 0 && (
              <>
                <hr className="text-[#282B30]" />
                <div className="flex flex-col space-y-4 mt-4 px-4 pb-4">
                  <p className="font-semibold">Neighboring Countries:</p>
                  <div className="flex flex-wrap gap-2">
                    {neighborCountries.map((neighbor) => (
                      <Link
                        key={neighbor.code}
                        to={`/countries/${neighbor.code}`}
                      >
                        <div className="flex flex-col cursor-pointer">
                          <img
                            src={neighbor.flag}
                            alt={neighbor.name}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <p className="text-center text-[0.75rem]">
                            {neighbor.name}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Tourist Images */}
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mt-6">Tourist Images</h2>
              {touristImages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                  {touristImages.map((img) => (
                    <div
                      key={img.id}
                      className="aspect-w-16 aspect-h-9 overflow-hidden rounded-xl shadow-md"
                    >
                      <img
                        src={img.webformatURL}
                        alt={img.tags}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p>No tourist images found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
