import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useGetCitiesQuery, useGetCountryQuery } from "@/store/api/toolsApi";

interface Country {
  name: string;
  image: string;
}

interface City {
  name: string;
  cityId: string;
  image: string;
}

const CountryTab: React.FC<{
  setLocation: React.Dispatch<React.SetStateAction<any>>;
}> = ({ setLocation }) => {
  const { data: countries, isLoading: isCountryLoading } =
    useGetCountryQuery<any>(null);

  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  const {
    data: cities,
    isLoading: isCitiesLoading,
    refetch: refetchCities,
  } = isCountryLoading
      ? useGetCitiesQuery({})
      : useGetCitiesQuery({ country: selectedCountry });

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
      setSelectedCity(cities[0]);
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
      cityId: "",
    }));
    refetchCities();
  };

  const handleCityChange = (event: any, newValue: City | null) => {
    if (newValue) {
      setSelectedCity(newValue);
      setLocation((prev: any) => ({
        ...prev,
        cityId: newValue.cityId,
        cityName: newValue.name,
      }));
    }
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

        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a city of your choice (Optional)
          </p>
          {/* Autocomplete for selecting cities */}
          <Autocomplete
            id="city-select-demo"
            options={cities || []}
            autoHighlight
            disableClearable={!selectedCity}
            value={selectedCity}
            onChange={handleCityChange}
            getOptionLabel={(option: any) => option?.name}
            className="mx-auto w-[60%] rounded-10 outline-none"
            renderOption={(props, option: any) => (
              <Box
                component="li"
                className="outline-none"
                sx={{
                  "& > img": {
                    mr: 2,
                    flexShrink: 0,
                    flexDirection: "column",
                  },
                }}
                {...props}
              >
                <img
                  src={option?.image}
                  alt={option?.name}
                  className="w-[30px] h-auto mr-2"
                />
                <div className="flex flex-col">
                  <div>{option?.name}</div>
                </div>
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select city/state"
                className="outline-none flex justify-between"
                inputProps={{
                  ...params.inputProps,
                  autoComplete: "new-password",
                }}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default CountryTab;
