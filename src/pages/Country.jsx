import { useEffect, useState } from "react";
import { fetchCountries } from "../api/countryData";
import { FaLongArrowAltRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Loader from "../components/UI/Loader";
import SearchFilter from "../components/UI/SearchFilter";
const Country = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const getCountries = async () => {
      try {
        const data = await fetchCountries();

        setCountries(data);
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
  const searchCountry = (country) => {
    if (search) {
      return country.name.toLowerCase().includes(search.toLowerCase())
    }
    return country;
  }
  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  }

  const filterCountries = countries.filter((country) => searchCountry(country) && filterRegion(country));
  return (
    <main className="min-h-screen py-12">
      <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter}
      countries = {countries} setCountries = {setCountries}
      />
      <div className="container mx-auto px-6">
        {/* <h1 className="text-5xl font-bold text-white mb-18 text-center">
          Facts About Countries
        </h1> */}

        <div className="xl:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filterCountries.length > 0 ?
            (filterCountries.map((country, index) => (
              <div
                key={index}
                className="relative border-2 border-transparent 
             [background:linear-gradient(71deg,#080509,#1a171c,#080509)] 
             bg-clip-padding rounded-[45px] 
             overflow-hidden shadow-lg hover:scale-105 
             transition-all duration-300 max-w-lg mx-auto w-full"
              >
                <div className="h-52 w-full overflow-hidden rounded-t-[45px]">
                  <img
                    src={country.flag}
                    alt={`${country.name} flag`}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>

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
                      <span className="font-semibold">Region:</span>
                      <span>{country.region}</span>
                    </p>

                    {/* <p className="flex justify-between items-center py-1 border-b border-gray-700">
                    <span className="font-semibold">Languages:</span>
                    <span> {Object.values(country.languages).join(", ")}</span>
                  </p> */}
                    <p className="flex justify-between items-center py-1 border-b border-gray-700">
                      <span className="font-semibold">Currency:</span>
                      <span>{country.currency}</span>
                    </p>

                    <Link to={`/country/${country.name}`}
                      className="w-full bg-[#202020] hover:bg-[#131313] border text-white px-8 py-3 rounded-xl flex items-center justify-center
                    font-semibold cursor-pointer transition-colors duration-300 mt-10"
                    >
                      Read More
                      <span className="flex items-center ml-2">
                        <FaLongArrowAltRight />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))
           ) : (
              <div className="col-span-full text-center text-gray-400 text-xl py-10">
               Oops Sorry !! No countries found. 
              </div>
            
        )}
        </div>
      </div>
    </main>
      
  )
};

export default Country;
