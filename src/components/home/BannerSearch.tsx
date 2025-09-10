import React, { useState } from "react";
import { Select, MenuItem } from "@mui/material";
import { useRouter } from 'next/navigation';
import Image from "next/image";
import Search from '../../../public/svgs/search-icon.png'

interface FilterOption {
  id: string;
  title: string;
  content?: string[];
  options?: string[];
  isSearchable?: boolean;
}

const BannerSearch = () => {
  const [country, setCountry] = useState("");
  const [scholarshipType, setScholarshipType] = useState("");
  const [courseLevel, setCourseLevel] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const queryParams = new URLSearchParams({
      country: country || "",
      scholarshipType: scholarshipType || "",
      courseLevel: courseLevel || "",
    }).toString();
    router.push(`/scholarships?${queryParams}`);
  };

  // Define the new options based on your provided data
  const filterOptions: FilterOption[] = [
    { id: '1', title: 'Course Level', content: ["Bachelor's", "Master's", "Doctoral", "PG Diploma"] },
    { id: '2', title: 'Scholarship Type', content: ['Academic Merit', 'Need-based', 'Field-Specific', 'Research and Innovation'] },
    { id: '3', title: 'Country', isSearchable: true, options: ['Global', 'US', 'Canada', 'Australia'] },
  ];

  return (
    <div className="lg:bg-white bg-[#4479CE1A] xl:p-4 md:p-3 p-2 rounded-2xl border border-[#E6E6E6] w-full xl:w-[660px]  max-w-4xl">
      <div className="flex md:justify-between gap-1.5 md:gap-0 lg:mb-8 mb-4 border-b-2 border-black py-3">
        <button className="bg-[#36013F] text-white lg:w-[300px] md:w-[200px] text-nowrap w-full px-2  font-bold py-4 rounded-xl lg:text-base mxs:text-[13px] text-[10px] transition">
          Search for Scholarship
        </button>
        <div className='hover:!rounded-xl border-grad-hover rounded-xl lg:w-[300px] lg:h-[56px] text-nowrap  md:w-[200px] w-full'>
          <button
            onClick={() => (window.location.href = "/education-loan")}
            className=" !text-[#36013F] hover:text-gradient  border border-[#1D3357] hover:border-none rounded-xl lg:w-[300px] lg:px-0 px-3 lg:py-0 py-3  lg:h-[56px]  lg:text-base mxs:text-[13px] text-[10px]   hover:font-bold"
          >
            <div className=""> Get an Education Loan</div>
          </button>

        </div>
      </div>

      <div className=" flex flex-col md:flex-row gap-2  items-center ">
        {/* Course Level Select */}
        <div className='md:w-6/7 w-full flex flex-col md:flex-row lg:space-x-3 md:space-x-1 space-y-4 md:space-y-0 items-center '>
          <Select
            className="!rounded-lg lg:px-3 px-1 w-full md:w-auto  bg-[#F5F6F7] !text-[#000A69] lg:!text-base !text-xs"
            value={courseLevel}
            onChange={(e) => setCourseLevel(e.target.value)}
            displayEmpty
            renderValue={(selected) => (selected ? selected : "Course Level")}
          >
            <MenuItem value="" disabled>
              Course Level
            </MenuItem>
            {filterOptions[0].content!.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>

          {/* Scholarship Type Select */}
          <Select
            className="!rounded-lg lg:px-3 px-1 w-full flex-1 min-w-0  bg-[#F5F6F7] !text-[#000A69] lg:!text-base !text-xs "
            value={scholarshipType}
            onChange={(e) => setScholarshipType(e.target.value)}
            displayEmpty
            renderValue={(selected) => (selected ? selected : "Scholarship Type")}
          >
            <MenuItem value="" disabled>
              Scholarship Type
            </MenuItem>
            {filterOptions[1].content!.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>

          {/* Country Select */}
          <Select
            className="!rounded-lg lg:px-3 px-1 w-full md:w-auto  bg-[#F5F6F7] !text-[#000A69] lg:!text-base !text-xs"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            displayEmpty
            renderValue={(selected) => (selected ? selected : "Country")}
          >
            <MenuItem value="" disabled>
              Country
            </MenuItem>
            {filterOptions[2].options!.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>

        </div>

        {/* Search Button */}
        <div className='md:w-1/7 w-full'>

          <button
            onClick={handleSearch}
            className="border border-[#E6E6E6] rounded-lg w-full py-2  lg:py-3.5 flex justify-center items-center bg-[#F5F6F7] text-white text-center"
          >
            <Image src={Search} alt="search" width={24} height={32} className="mx-1 " />
          </button>
        </div>
      </div>

    </div>
  );
};

export default BannerSearch;