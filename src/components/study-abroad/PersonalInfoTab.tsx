// PersonalInfoTab.tsx
import React, { useState, useEffect, useMemo } from "react";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const countryCodes = [
  { code: "+1", label: "USA" },
  { code: "+44", label: "UK" },
  { code: "+91", label: "IND" },
  { code: "+61", label: "AUS" },
];

interface PersonalInfoTabProps {
  setProgramListPayload: React.Dispatch<React.SetStateAction<any>>;
  setIsNextEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  programListPayload: any;
}

export default function PersonalInfoTab({
  setProgramListPayload,
  setIsNextEnabled,
  programListPayload,
}: PersonalInfoTabProps) {
  const [name, setName] = useState<string>(programListPayload?.name || "");
  const [email, setEmail] = useState<string>(programListPayload?.email || "");
  const [mobileNumber, setMobileNumber] = useState<string>(programListPayload?.mobileNumber || "");
  const [countryCode, setCountryCode] = useState<string>(programListPayload?.countryCode || "+91");
  const [mobileError, setMobileError] = useState<string>("");

  const userData = useMemo(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          // Access nested user object
          if (parsedUser?.user && parsedUser?.accessToken) {
            console.log('Parsed user data:', parsedUser.user); // Debug log
            return {
              name: parsedUser.user.name || '',
              email: parsedUser.user.email || '',
              mobileNumber: parsedUser.user.phoneNumber || '',
            };
          }
        } catch (error) {
          console.error('Error parsing user data from localStorage:', error);
        }
      }
      console.log('No user data found in localStorage'); // Debug log
    }
    return null;
  }, []);

  useEffect(() => {
    if (userData) {
      setName(userData?.name)
      setEmail(userData?.email)
      setMobileNumber(userData?.mobileNumber)
    }
  }, [userData])

  useEffect(() => {
    setProgramListPayload((prev: any) => ({
      ...prev,
      name,
      email,
      mobileNumber,
      countryCode,
    }));

    // Enable "Next" button only if all fields are filled
    setIsNextEnabled(
      name.trim() !== "" &&
      email.trim() !== "" &&
      mobileNumber.length === 10 &&
      mobileError === ""
    );
  }, [name, email, mobileNumber, countryCode]);

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters

    if (value.startsWith("0")) value = value.substring(1);
    if (value.startsWith("91") && value.length > 10) value = value.substring(2);
    if (value.length > 10) value = value.substring(0, 10);

    setMobileNumber(value);

    if (value.length !== 10) {
      setMobileError("Mobile number must be exactly 10 digits.");
    } else {
      setMobileError("");
    }
  };

  return (
    <div className="font-montserrat">
      <h2 className="text-3xl font-bold mb-12">Personal Information</h2>
      <div className="flex flex-col gap-6">
        <div className="md:w-[60%] w-[100%]">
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

        <div className="md:w-[60%] w-[100%]">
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

        <div className="h-20 md:w-[60%] w-[100%]">
          <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
            Mobile Number<span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2">
            <Select
              name="countryCode"
              className=" h-[56px]  text-sm md:text-base"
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
}