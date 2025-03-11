import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import flightImage from "../../../public/study-abroad/flight-image.svg";
import Image from "next/image";
import { 
  useLazyStudyAbroadUniversityListQuery, 
  useStudyAbroadCountriesQuery 
} from "@/store/api/toolsApi";

interface UniversityType {
  universitySymbol: string | undefined;
  universityName: string;
  _id: string;
  location: string;
}

interface CountryType {
  countryId: string;
  name: string;
  flag: string;
}

const countryCodes = [
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  { code: "+91", label: "IND" },
  { code: "+61", label: "AUS" },
];

export default function UniversityTab({
  setProgramListPayload,
  setIsNextEnabled
}: {
  setProgramListPayload: React.Dispatch<React.SetStateAction<any>>;
  setIsNextEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { data: countries, isLoading: isCountriesLoading } =
    useStudyAbroadCountriesQuery<any>(null);
  
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryType | null>(null);
  const [selectedUniversity, setSelectedUniversity] = useState<UniversityType | null>(null);
  
  // New states for additional inputs
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>("+91");
  const [mobileError, setMobileError] = useState<string>("");

  const [getUniversityList, { data: universityList = [], isLoading: isUniversityLoading }] =
    useLazyStudyAbroadUniversityListQuery();

  useEffect(() => {
    if (selectedCountryId) {
      getUniversityList({ countryId: selectedCountryId });
    }
  }, [selectedCountryId]);

  useEffect(() => {
    setProgramListPayload((prev: any) => ({
      ...prev,
      countryId: selectedCountryId,
      universityId: selectedUniversity?._id,
      name,
      email,
      mobileNumber,
    }));
    
    // Enable "Next" button only if all fields are filled
    setIsNextEnabled(
      !!selectedCountryId &&
      !!selectedUniversity &&
      name.trim() !== "" &&
      email.trim() !== "" &&
      mobileNumber.length === 10 &&
      mobileError === ""
    );
  }, [selectedCountryId, selectedUniversity, name, email, mobileNumber]);

  if (isCountriesLoading) {
    return <div>Loading...</div>;
  }
  const handleCountrySelect = (event: any, newValue: CountryType | null) => {
    if (newValue) {
      setSelectedCountry(newValue);
      setSelectedCountryId(newValue.countryId);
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

  

  return (
    <div className="font-montserrat">
      <h2 className="text-3xl font-bold mb-12">University</h2>
      <div className="flex items-center gap-12">
        <div className="w-full">
          <div className="flex flex-col gap-6">
            <p className="font-bold lg:text-xl text-base text-[#02347D]">Select a country</p>
            <Autocomplete
              id="country-select-autocomplete"
              options={countries || []}
              getOptionLabel={(option: CountryType) => option?.name}
              value={selectedCountry}
              onChange={handleCountrySelect}
              className="md:w-[80%] w-[100%] rounded-10 outline-none"
              renderOption={(props, option: CountryType) => (
                <Box component="li" sx={{ display: "flex", alignItems: "center" }} {...props}>
                  <img src={option?.flag} alt={option?.name} style={{ width: "30px", marginRight: "10px" }} />
                  {option?.name}
                </Box>
              )}
              renderInput={(params) => (
                <TextField {...params} label="Select Country"  className="outline-none flex justify-between" />
              )}
            />
          </div>

          {/* University Selection Section */}
          <div className="flex flex-col gap-6 pt-4 mt-10">
            <p className="font-bold lg:text-xl text-base text-[#02347D]">Which university/college are you planning to attend?</p>
            <Autocomplete
              id="university-select-demo"
              options={universityList?.data || []}
              getOptionLabel={(option: any) => option?.universityName}
              autoHighlight
              disableClearable={!selectedUniversity}              value={selectedUniversity}
              onChange={(event: any, newValue: UniversityType | null) => {
                if (newValue) {
                  setSelectedUniversity(newValue);
                }
              }}
              className="md:w-[80%] w-[100%] rounded-10 outline-none"
              renderOption={(props, option: UniversityType) => (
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
                    <div className="text-neutral-400 text-xs">{option?.location}</div>
                  </div>
                </Box>
              )}
              renderInput={(params) => (
                <TextField {...params} label="Select college/university"  className="outline-none flex justify-between"
                inputProps={{
                  ...params.inputProps,
                  autoComplete: "new-password",
                }} />
              )}
            />
          </div>

          {/* New Inputs: Name, Email, Number */}
          <div className="flex flex-col gap-6 pt-4 mt-10">
            <p className="font-bold text-xl text-[#02347D]">Personal Information</p>

            <div  className="md:w-[80%] w-[100%]">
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
            

            <div  className="md:w-[80%] w-[100%]">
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

            <div className="h-20 md:w-[80%] w-[100%] ">
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
              Mobile Number<span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <Select
                name="countryCode"
                className="md:w-[13%]  h-[56px] xs:text-xs text-sm md:text-base"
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

        <Image
          src={flightImage}
          alt="bannerImage"
          className="lg:w-[550px] w-[400px] hidden md:block h-auto"
        />
      </div>
    </div>
  );
}
