import React, { useEffect, useState } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useGetCitiesQuery, useGetCountryQuery } from "@/store/api/toolsApi";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

interface Country {
  name: string;
  countryId: string;
  flag: string;
}

interface City {
  name: string;
  cityId: string;
  image: string;
}

const countryCodes = [
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  { code: "+91", label: "IND" },
  { code: "+61", label: "AUS" },
];

const CountryTab: React.FC<{
  setLocation: React.Dispatch<React.SetStateAction<any>>;
  setIsNextEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ setLocation,  setIsNextEnabled }) => {
  const { data: countries, isLoading: isCountryLoading } =
    useGetCountryQuery<any>(null);

  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [mobileNumber, setMobileNumber] = useState<string>("");
    const [countryCode, setCountryCode] = useState<string>("+91");
    const [mobileError, setMobileError] = useState<string>("");

  const {
    data: cities,
    isLoading: isCitiesLoading,
    refetch: refetchCities,
  } = isCountryLoading
      ? useGetCitiesQuery({})
      : useGetCitiesQuery({ country: selectedCountry?.name });

      useEffect(() => {
        if (!isCountryLoading && countries && countries.length > 0) {
          setSelectedCountry(countries[0]);
          setLocation((prev: any) => ({
            ...prev,
            countryName: countries[0].name,
            countryId: countries[0].countryId,
          }));
        }
      }, [isCountryLoading, countries, setLocation]);
    
      // Auto-select first available city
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
    
      // Watch for changes in country, city, or mobile number and update state
      useEffect(() => {
        setLocation((prev: any) => ({
          ...prev,
          countryId: selectedCountry?.countryId || "",
          countryName: selectedCountry?.name || "",
          cityId: selectedCity?.cityId || "",
          cityName: selectedCity?.name || "",
          name,
          email,
          mobileNumber,
        }));
        checkIfNextEnabled();
      }, [selectedCountry, selectedCity, mobileNumber]);
    
      const checkIfNextEnabled = () => {
        setIsNextEnabled(
          !!selectedCountry &&
          !!selectedCity &&
          name.trim() !== "" &&
          email.trim() !== "" &&
          mobileNumber.length === 10 &&
          mobileError === ""
        );
      };

  const handleCountryChange = (event: any, newValue: Country | null) => {
    if (newValue) {
      setSelectedCountry(newValue);
      setLocation((prev: any) => ({
        ...prev,
        countryId: newValue.countryId,
        countryName: newValue.name,
        cityName: "",
        cityId: "",
      }));
      refetchCities();
    }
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

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters

    // Remove +91 or leading 0
    if (value.startsWith("0")) {
      value = value.substring(1);
    }
    if (value.startsWith("91") && value.length > 10) {
      value = value.substring(2);
    }

    // Restrict to 10 digits
    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    setMobileNumber(value);

    // Validation
    if (value.length !== 10) {
      setMobileError("Mobile number must be exactly 10 digits.");
    } else {
      setMobileError("");
    }
  };

  if (isCountryLoading || isCitiesLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="font-montserrat">
      <h2 className="text-3xl font-bold mb-12">Country</h2>
      <div className="flex flex-col gap-12">
        {/* Autocomplete for selecting countries */}
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a country of your choice
          </p>
          <Autocomplete
            id="country-select-demo"

            options={countries || []}
            autoHighlight
            disableClearable={!selectedCountry}
            value={selectedCountry}
            onChange={handleCountryChange}
            getOptionLabel={(option: Country) => option?.name}
            className=" sm:w-[60%] w-[100%] rounded-10 outline-none "
            renderOption={(props, option: Country) => (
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
                  src={option?.flag}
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
                label="Select country"
                className="outline-none flex justify-between"
                inputProps={{
                  ...params.inputProps,
                  autoComplete: "new-password",
                }}
              />
            )}
          />
        </div>

        {/* Autocomplete for selecting cities */}
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">
            Select a city of your choice 
          </p>
          <Autocomplete
            id="city-select-demo"
            options={cities || []}
            autoHighlight
            disableClearable={!selectedCity}
            value={selectedCity}
            onChange={handleCityChange}
            getOptionLabel={(option: City) => option?.name}
            className="sm:mr-auto sm:w-[60%] w-[100%] rounded-10 outline-none"
            renderOption={(props, option: City) => (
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
      <div className="flex flex-col gap-6 pt-4 mt-10">
                  <p className="font-bold text-xl text-[#02347D]">Personal Information</p>
      
                  <div className="sm:w-[60%] w-[100%]">
                    <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
                      Name<span className="text-red-500">*</span>
                    </label>
                    <TextField
                      id="name"
                      name="name"
                      variant="outlined"
                      fullWidth
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                       
                    />
                  </div>
                  
      
                  <div className="sm:w-[60%] w-[100%]">
                    <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
                      Email<span className="text-red-500">*</span>
                    </label>
                    <TextField
                      id="email"
                      name="email"
                      type="email"
                      variant="outlined"
                      fullWidth
                      value={email}
                    onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@gmail.com"
                      
                    />
                  </div>
      
                  <div className="h-20 sm:w-[60%] w-[100%] ">
                  <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
                    Mobile Number<span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <Select
                      name="countryCode"
                      className=":w-[13%]  h-[56px] xs:text-xs text-sm md:text-base"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      {countryCodes.map((code) => (
                        <MenuItem key={code.code} value={code.code}>
                          {code.code}
                        </MenuItem>
                      ))}
                    </Select>
                    <TextField
                      required
                      fullWidth
                      id="mobileNumber"
                      name="mobileNumber"
                      className=""
                      autoComplete="tel"
                      placeholder="Enter Mobile Number"
                      value={mobileNumber}
                      onChange={handleMobileChange}
                      error={mobileError !== ""}
                      helperText={mobileError}
                    />
                  </div>
                </div>
                  
                  
                </div>
    </div>
  );
};

export default CountryTab;
