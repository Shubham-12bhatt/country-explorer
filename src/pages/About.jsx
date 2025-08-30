import { useState, useEffect } from "react";
import { fetchCountries } from "../api/countryData";

const About = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCountries = async () => {
      try {
        const data = await fetchCountries();
        
        setCountries(data.slice(0, 9));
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading countries...</div>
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
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-white mb-18 text-center">
          Facts About Countries
        </h1>

        <div className="xl:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {countries.map((country, index) => (
            <div
              key={index}
              className="relative border-2 border-transparent 
             [background:linear-gradient(71deg,#080509,#1a171c,#080509)] 
             bg-clip-padding rounded-[45px] 
             overflow-hidden shadow-lg hover:scale-105 
             transition-all duration-300 max-w-lg mx-auto w-full"
            >
              {/* <div className="h-52 w-full overflow-hidden rounded-t-[45px]">
                <img
                  src={country.flag}
                  alt={`${country.name} flag`}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
              </div> */}

              <div className="p-6 space-y-4 relative ">
                <h2 className="text-2xl font-bold text-white mb-4 relative z-10">
                  {country.name}
                </h2>

                <div className="space-y-2 text-gray-300 relative z-10">
                  <p className="flex justify-between items-center py-1 border-b border-gray-700">
                    <span className="font-semibold">Capital:</span>
                    <span>{country.capital}</span>
                  </p>
                  <p className="flex justify-between items-center py-1 border-b border-gray-700">
                    <span className="font-semibold">Population:</span>
                    <span>{country.population}</span>
                  </p>
                  <p className="flex justify-between items-center py-1 border-b border-gray-700">
                    <span className="font-semibold">Languages:</span>
                    <span> {Object.values(country.languages).join(", ")}</span>
                  </p>
                  {/* <p className="flex justify-between items-center py-1 border-b border-gray-700">
                    <span className="font-semibold">Currency:</span>
                    <span>{country.currency}</span>
                  </p> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default About;
