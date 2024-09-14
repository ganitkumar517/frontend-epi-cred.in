import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useGetCitiesQuery, useGetCountryQuery } from "@/store/api/toolsApi";

// Interfaces for Country and cities
interface Country {
  name: string;
  image: string;
}
interface City {
  name: string;
  image: string;
}

const CountryTab: React.FC<{
  setLocation: React.Dispatch<React.SetStateAction<any>>;
}> = ({ setLocation }) => {
  // State management for country and cities
  const { data: countries, isLoading: isCountryLoading } =
    useGetCountryQuery<any>(null);

  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [showCities, setShowCities] = useState(false); // Toggle for showing cities

  const {
    data: cities,
    isLoading: isCitiesLoading,
    refetch: refetchCities,
  } = isCountryLoading
      ? useGetCitiesQuery({})
      : useGetCitiesQuery({ country: selectedCountry });

  const [selectedCity, setSelectedCity] = useState<string>("");

  useEffect(() => {
    if (!isCountryLoading && countries && countries.length > 0) {
      setSelectedCountry(countries[0].name);
      setLocation((prev: any) => ({
        ...prev,
        countryName: countries[0].name,
        countryId: countries[0].countryId,
      }));
    }
  }, [isCountryLoading, countries, setLocation]);

  useEffect(() => {
    if (!isCitiesLoading && cities && cities.length > 0) {
      setSelectedCity(cities[0].name);
      setLocation((prev: any) => ({
        ...prev,
        cityName: cities[0].name,
        cityId: cities[0].cityId,
      }));
    }
  }, [isCitiesLoading, cities, setLocation]);

  const handleCountryClick = (countryId: string, countryName: string) => {
    setSelectedCountry(countryName);
    setLocation((prev: any) => ({
      ...prev,
      countryId: countryId,
      countryName: countryName,
      cityName: "",
      cityId: ""
    }));
    refetchCities();
  };

  const handleCityClick = (cityId: string, cityName: string) => {
    setSelectedCity(cityName);
    setLocation((prev: any) => ({
      ...prev,
      cityId: cityId,
      cityName: cityName
    }));
    setShowCities(false); // Hide the cities list after selection
  };

  if (isCountryLoading || isCitiesLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Country</h5>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a country of your choice
          </p>
          {/* component to render all countries */}
          <div className="flex flex-wrap max-w-full">
            {countries?.map((country: any, index: number) => (
              <div
                key={index}
                className={`p-2 flex justify-start cursor-pointer`}
                onClick={() =>
                  handleCountryClick(country?.countryId, country?.name)
                }
              >
                <div
                  className={`${selectedCountry === country?.name
                    ? "border-2 border-neutral-600 bg-green-100"
                    : "border-2 border-[#E34731]"
                    } rounded-[24px] overflow-hidden text-center mx-2 flex p-2 px-5 w-max`}
                >
                  <p className="m-2">{country?.name}</p>
                  <img
                    src={country.flag}
                    alt={country.name}
                    className="w-[30px] h-auto"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Button to show cities */}
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a city of your choice (Optional)
          </p>
          <div className="flex justify-center items-center">

            <button
              onClick={() => setShowCities(!showCities)}
              className="shin bg-white border-gradient p-2 w-[700px] rounded-10   font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"

            ><div className='text-black'>  <AddIcon className="mr-2 text-blue-600 mb-1" /> Select City/State</div>

            </button>
          </div>

          {/* Conditionally render city selection */}
          {showCities && (
            <div className="flex flex-wrap max-w-full overflow-y-scroll h-[150px]">
              {cities?.map((city: any, index: number) => (
                <div
                  key={index}
                  onClick={() => handleCityClick(city?.cityId, city?.name)}
                  className={`p-2 flex justify-start cursor-pointer `}
                >
                  <div
                    className={`${selectedCity === city?.name
                      ? "border-2 border-neutral-600 bg-green-100"
                      : "border-2 border-[#E34731]"
                      } rounded-[24px] overflow-hidden text-center mx-2 flex p-2 px-5 w-max`}
                  >
                    <p className="m-2">{city?.name}</p>
                    <img
                      src={city?.image}
                      alt={city?.name}
                      className="w-[30px] h-auto"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryTab;
