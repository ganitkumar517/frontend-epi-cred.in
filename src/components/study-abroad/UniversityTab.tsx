import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import flightImage from "../../../public/study-abroad/flight-image.svg";
import Image from "next/image";
import { useLazyStudyAbroadUniversityListQuery, useStudyAbroadCountriesQuery, useStudyAbroadUniversityListQuery } from "@/store/api/toolsApi";


interface UniversityType {
  universityName: string;
  _id: string
  location: string;
}

export default function UniversityTab({
  setProgramListPayload,
}: {
  setProgramListPayload: React.Dispatch<React.SetStateAction<any>>;
}) {
  const { data: countries, isLoading: isCountriesLoading } =
    useStudyAbroadCountriesQuery<any>(null);
  const [selectedCountryId, setSelectedCountryId] = useState(null);
  const [selectedUniversity, setSelectedUniversity] =
    useState<UniversityType | null>(null);
  // const { data: universityList = [], isLoading: isUniversityLoading } =
  //   isCountriesLoading
  //     ? useStudyAbroadUniversityListQuery<any>({})
  //     : useStudyAbroadUniversityListQuery<any>({
  //       countryId: selectedCountryId,
  //     });
  const [getUniversityList, { data: universityList = [], isLoading: isUniversityLoading }] = useLazyStudyAbroadUniversityListQuery()
  useEffect(() => {
    if (selectedCountryId) {
      getUniversityList({
        countryId: selectedCountryId,
      })
    }
  }, [selectedCountryId])

  useEffect(() => {
    if (!isCountriesLoading && countries && countries.length > 0) {
      setSelectedCountryId(countries[0].countryId);
    }
  }, [isCountriesLoading, countries]);

  useEffect(() => {
    setProgramListPayload((prev: any) => ({
      ...prev,
      countryId: selectedCountryId,
    }));
    setSelectedUniversity(null);
    console.log(selectedCountryId)
  }, [selectedCountryId]);

  useEffect(() => {
    if (selectedUniversity) {
      setProgramListPayload((prev: any) => ({
        ...prev,
        universityId: selectedUniversity._id,
      }));
    }
    console.log(selectedUniversity)
  }, [selectedUniversity]);

  if (isCountriesLoading) {
    return <div>loading...</div>;
  }
  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">University</h5>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl text-[#02347D]">Choose a country</p>
          <div className="flex max-w-full overflow-x-auto">
            {countries?.map((country: any, index: number) => (
              <div
                key={index}
                className={`p-2 flex justify-start cursor-pointer`}
                onClick={() => setSelectedCountryId(country?.countryId)}
              >
                <div
                  className={`${selectedCountryId === country?.countryId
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
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            Which university/college are you planning to attend?
          </p>
          <div className="flex flex-row align-top overflow-visible">
            <Autocomplete
              id="country-select-demo"
              options={universityList?.data}
              autoHighlight
              disableClearable={!selectedUniversity}
              value={selectedUniversity}
              onChange={(event: any, newValue: UniversityType | null) => {
                if (newValue) {
                  setSelectedUniversity(newValue);
                }
              }}
              getOptionLabel={(option: any) => option?.universityName}
              className="sm:mx-auto sm:w-[60%] w-[100%] rounded-10 outline-none"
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
