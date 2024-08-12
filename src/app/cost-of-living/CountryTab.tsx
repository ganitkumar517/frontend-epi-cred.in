import React, { useEffect } from "react";
import { useState } from "react";
import { useGetCitiesQuery, useGetCountryQuery } from "../../store/Api";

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
      }));
    }
  }, [isCountryLoading, countries, setLocation]);

  useEffect(() => {
    if (!isCitiesLoading && cities && cities.length > 0) {
      setSelectedCity(cities[0].name);
      setLocation((prev: any) => ({
        ...prev,
        cityName: cities[0].name,
      }));
    }
  }, [isCitiesLoading, cities, setLocation]);

  const handleCountryClick = (countryId: string, countryName : string) => {
    setSelectedCountry(countryName);
    setLocation((prev: any) => ({
      ...prev,
      countryId: countryId,
      countryName : countryName,
      cityName: "",
      cityId : ""
    }));
    refetchCities();
  };
  const handleCityClick = (cityId: string, cityName : string) => {
    setSelectedCity(cityName);
    setLocation((prev: any) => ({
      ...prev,
      cityId: cityId,
      cityName : cityName
    }));
  };

  if (isCountryLoading || isCitiesLoading) {
    return <div>Loading...</div>;
  }
  console.log(countries, cities)
  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Country</h5>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a country of your choice
          </p>
          {/* component to render all countries  */}
          <div className="flex flex-nowrap gap-10 overflow-x-scroll no-scrollbar">
            {countries?.map((country: any, index: number) => (
              <div
                key={index}
                onClick={() =>
                  handleCountryClick(country?.countryId, country?.name)
                }
                className={`border ${
                  selectedCountry === country?.name
                    ? "grad-border"
                    : "border-[#E6E6E6]"
                } rounded-10 p-2 w-52 h-52 text-center flex justify-between flex-col shrink-0 cursor-pointer hover:grad-border`}
              >
                <img
                  src={country.flag}
                  alt={country.name}
                  width={202}
                  height={202}
                  className="rounded-10 h-[160px] w-[202px]"
                />
                <span className="font-normal text-[#4479CE]">
                  {country?.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a city of your choice (Optional)
          </p>
          {/* component to render all cities  */}
          <div className="flex flex-nowrap gap-10 overflow-x-scroll overflow-y-hidden no-scrollbar">
            {cities?.map((city: any, index: number) => (
              <div
                key={index}
                onClick={() => handleCityClick(city?.cityId, city?.name)}
                className={`border ${
                  selectedCity === city?.name
                    ? "grad-border"
                    : "border-[#E6E6E6]"
                } rounded-10 p-2 w-52 h-52 text-center flex justify-between flex-col shrink-0 cursor-pointer hover:grad-border`}
              >
                <img
                  src={city?.image}
                  alt={city?.name}
                  width={202}
                  height={202}
                  className="rounded-10 h-[160px] w-[202px]"
                />
                <span className="font-normal text-[#4479CE]">
                  {city?.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryTab;
