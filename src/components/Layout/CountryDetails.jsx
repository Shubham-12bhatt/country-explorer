import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCountries } from "../../api/countryData";
import Loader from "../UI/Loader";

const CountryDetails = () => {
  const { name } = useParams();

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCountries = async () => {
      try {
        const data = await fetchCountries();
        const updatedData = data.find((user) => user.name === name);
        setCountries(updatedData);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch countries. Please try again later.");
        setLoading(false);
      }
    };

    getCountries();
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#090a0e]/80 z-50">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }
  return (
    <main className="min-h-screen py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-12 text-center">
            {countries.name}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Flag and Coat of Arms */}
            <div className="space-y-6">
              <div
                className="relative border-2 border-transparent 
                [background:linear-gradient(71deg,#080509,#1a171c,#080509)] 
                bg-clip-padding rounded-[30px] overflow-hidden shadow-lg p-4"
              >
                <img
                  src={countries.flag}
                  alt={`${countries.name} flag`}
                  className="w-full h-[300px] object-cover rounded-2xl"
                />
              </div>
              {countries.coatOfArms && (
                <div
                  className="relative border-2 border-transparent 
                  [background:linear-gradient(71deg,#080509,#1a171c,#080509)] 
                  bg-clip-padding rounded-[30px] overflow-hidden shadow-lg p-4"
                >
                  <img
                    src={countries.coatOfArms}
                    alt={`${countries.name} coat of arms`}
                    className="w-48 h-48 mx-auto object-contain"
                  />
                  <p className="text-center text-gray-400 mt-2">Coat of Arms</p>
                </div>
              )}
            </div>

            {/* Right Side - Country Information */}
            <div
              className="relative border-2 border-transparent 
              [background:linear-gradient(71deg,#080509,#1a171c,#080509)] 
              bg-clip-padding rounded-[30px] p-8 shadow-lg"
            >
              <div className="space-y-4 text-gray-300">
                <div className="border-b border-gray-700 pb-4">
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    Official Information
                  </h2>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Official Name:</span>
                    <span>{countries.officialName}</span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Capital:</span>
                    <span>{countries.capital}</span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Region:</span>
                    <span>{countries.region}</span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Subregion:</span>
                    <span>{countries.subregion}</span>
                  </p>
                </div>

                <div className="border-b border-gray-700 pb-4">
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    Geography
                  </h2>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Continent:</span>
                    <span>{countries.continents}</span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Area:</span>
                    <span>{countries.area}</span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Borders:</span>
                    <span className="text-right">{countries.borders}</span>
                  </p>
                </div>

                <div className="border-b border-gray-700 pb-4">
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    People & Culture
                  </h2>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Population:</span>
                    <span>{countries.population}</span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Languages:</span>
                    <span className="text-right">
                      {countries.languages.join(", ")}
                    </span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Currency:</span>
                    <span className="text-right">{countries.currency}</span>
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    Additional Information
                  </h2>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Timezones:</span>
                    <span className="text-right">
                      {countries.timezones.join(", ")}
                    </span>
                  </p>
                  <p className="flex justify-between py-2">
                    <span className="font-semibold">Start of Week:</span>
                    <span>{countries.startOfWeek}</span>
                  </p>
                  <a
                    href={countries.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CountryDetails;
