import { RiArrowDropDownLine } from "react-icons/ri";
const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {
  const handleInputChange = (event) => {
    event.preventDefault();
    setSearch(event.target.value);
  };
  const handleSelectChange = (e) => {
    e.preventDefault();
    setFilter(e.target.value);
  };
  const sortCountries = (value) => {
    const sortCountry = [...countries].sort((a, b) => {
      return value === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    });
    setCountries(sortCountry);
  };
  return (
    <section className="mb-12">
      <div className="container mx-auto px-6">
        <div className=" flex flex-wrap items-center xl:px-22 gap-4 lg:gap-6 justify-between">
          {/* Search Input */}
          <div className=" sm:w-auto w-full xl:w-80">
            <div className="relative ">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={handleInputChange}
                className="w-full  px-4 py-2 rounded-xl border border-gray-700 bg-[#202020] text-white text-sm
                placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                transition-all duration-300"
              />
              <svg
                className="absolute right-3 top-2.5 h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="flex sm:flex-nowrap gap-4">
            <div className="w-full sm:w-auto min-w-[140px]">
              <select
                onChange={(e) => sortCountries(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-gray-700 bg-[#202020] text-white text-sm
              appearance-none cursor-pointer hover:border-gray-600 focus:border-blue-500 
              focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-300"
              >
                <option value="">Sort By</option>
                <option value="asc">(A → Z)</option>
                <option value="desc">(Z → A)</option>
              </select>
            </div>

            {/* Region Filter */}
            <div className="w-full sm:w-auto min-w-[140px]">
              <select
                value={filter}
                onChange={handleSelectChange}
                className="w-full px-4 py-2 rounded-xl border border-gray-700 bg-[#202020] text-white text-sm
              appearance-none cursor-pointer hover:border-gray-600 focus:border-blue-500 
              focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-300"
              >
                <option value="all">All</option>
                <option value="Africa">Africa</option>
                <option value="Americas">Americas</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchFilter;
