import axios from 'axios';

const BASE_URL =
  'https://restcountries.com/v3.1/independent?status=true&fields=name,flags,capital,population,region,subregion,languages,currencies,cca2,area,borders,timezones,continents,maps,coatOfArms,startOfWeek';

export const fetchCountries = async () => {
  try {
    const response = await axios.get(BASE_URL);

    const formattedData = response.data.map(country => ({
      name: country.name?.common || country.name,
      officialName: country.name?.official || "N/A", // official name
      flag: country.flags?.png || country.flags?.svg || 
            `https://flagcdn.com/w320/${country.cca2?.toLowerCase()}.png`,
      coatOfArms: country.coatOfArms?.png || null, //  interesting
      capital: Array.isArray(country.capital) ? country.capital[0] : country.capital || "N/A",
      population: country.population ? new Intl.NumberFormat().format(country.population) : "Unknown",
      region: country.region || "N/A",
      subregion: country.subregion || "N/A",
      area: country.area ? `${new Intl.NumberFormat().format(country.area)} km²` : "Unknown", // 
      borders: country.borders?.length > 0 ? country.borders.join(", ") : "No land borders",
      languages: country.languages ? Object.values(country.languages) : ["Unknown"],
      currency: country.currencies 
        ? Object.values(country.currencies).map(curr => `${curr.name} (${curr.symbol || 'N/A'})`).join(', ')
        : "N/A",
      timezones: country.timezones || ["N/A"],
      continents: country.continents || ["N/A"],
      maps: country.maps?.googleMaps || "N/A",
      startOfWeek: country.startOfWeek || "N/A",
    }));

    return formattedData;
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
};
