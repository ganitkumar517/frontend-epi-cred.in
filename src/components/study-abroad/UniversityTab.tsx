import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Button from "@mui/material/Button"; // Import MUI Button

import flightImage from "../../../public/study-abroad/flight-image.svg";
import Image from "next/image";
import { useLazyStudyAbroadUniversityListQuery, useStudyAbroadCountriesQuery } from "@/store/api/toolsApi";

interface UniversityType {
  universityName: string;
  _id: string;
  location: string;
}

interface CountryType {
  countryId: string;
  name: string;
  flag: string;
}

export default function UniversityTab({
  setProgramListPayload,
}: {
  setProgramListPayload: React.Dispatch<React.SetStateAction<any>>;
}) {
  const { data: countries, isLoading: isCountriesLoading } =
    useStudyAbroadCountriesQuery<any>(null);
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryType | null>(null);
  const [selectedUniversity, setSelectedUniversity] = useState<UniversityType | null>(null);

  const [getUniversityList, { data: universityList = [], isLoading: isUniversityLoading }] =
    useLazyStudyAbroadUniversityListQuery();

  useEffect(() => {
    if (selectedCountryId) {
      getUniversityList({
        countryId: selectedCountryId,
      });
    }
  }, [selectedCountryId]);

  useEffect(() => {
    setProgramListPayload((prev: any) => ({
      ...prev,
      countryId: selectedCountryId,
    }));
    setSelectedUniversity(null);
  }, [selectedCountryId]);

  useEffect(() => {
    if (selectedUniversity) {
      setProgramListPayload((prev: any) => ({
        ...prev,
        universityId: selectedUniversity._id,
      }));
    }
  }, [selectedUniversity]);

  if (isCountriesLoading) {
    return <div>Loading...</div>;
  }

  // Function to handle country selection from dropdown
  const handleCountrySelect = (event: any, newValue: CountryType | null) => {
    if (newValue) {
      setSelectedCountry(newValue);
      setSelectedCountryId(newValue.countryId);
    }
  };

  return (
    <div className="font-montserrat">
      <h2 className="text-3xl font-bold mb-12">University</h2>
      <div className="flex flex-col gap-12">
        {/* Autocomplete for selecting a country */}
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Select a country</p>
          <Autocomplete
            id="country-select-autocomplete"
            options={countries || []} // Use countries data as options
            getOptionLabel={(option: CountryType) => option?.name} // Display country name
            value={selectedCountry}
            onChange={handleCountrySelect}
            className=" sm:w-[60%] w-[100%] rounded-10 outline-none "
            renderOption={(props, option: CountryType) => (
              <Box
                component="li"
                sx={{ display: "flex", alignItems: "center" }}
                {...props}
              >
                <img
                  src={option?.flag}
                  alt={option?.name}
                  style={{ width: "30px", marginRight: "10px" }}
                />
                {option?.name}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Country"
                className="sm:mx-auto sm:w-[60%] w-[100%]"
              />
            )}
          />
        </div>

        {/* Display selected countries in the scrollable list */}
        {/* <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Or choose a country from the list</p>
          <div className="flex max-w-full overflow-x-auto">
            {countries?.map((country: CountryType, index: number) => (
              <div
                key={index}
                className="p-2 flex justify-start cursor-pointer"
                onClick={() => setSelectedCountryId(country?.countryId)}
              >
                <div
                  className={`${
                    selectedCountryId === country?.countryId
                      ? "border-2 border-neutral-600 bg-green-100"
                      : "border-2 border-[#E34731]"
                  } rounded-[24px] overflow-hidden text-center md:mx-2 flex md:p-2 p-1 px-3 md:px-5 w-max`}
                >
                  <p className="m-2">{country?.name}</p>
                  <img
                    src={country?.flag}
                    alt={country?.name}
                    className="w-[30px] h-auto"
                  />
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* University Selection Section */}
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            Which university/college are you planning to attend?
          </p>
          <div className="flex flex-row align-top overflow-visible">
            <Autocomplete
              id="university-select-demo"
              options={universityList?.data || []}
              autoHighlight
              disableClearable={!selectedUniversity}
              value={selectedUniversity}
              onChange={(event: any, newValue: UniversityType | null) => {
                if (newValue) {
                  setSelectedUniversity(newValue);
                }
              }}
              getOptionLabel={(option: any) => option?.universityName}
              className="sm:mr-auto sm:w-[60%] w-[100%] rounded-10 outline-none"
              renderOption={(props: any, option: any) => (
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
                    src={option?.universitySymbol}
                    alt={option?.universityName}
                    className="w-[30px] h-auto mr-2"
                  />
                  <div className="flex flex-col">
                    <div>{option?.universityName}</div>
                    <div className="text-neutral-400 text-xs">
                      {option?.location}
                    </div>
                  </div>
                </Box>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select college/university"
                  className="outline-none flex justify-between"
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: "new-password",
                  }}
                />
              )}
            />
            <Image
              src={flightImage}
              alt="bannerImage"
              className="w-[250px] hidden sm:block h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
