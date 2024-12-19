import React from "react";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TodayIcon from '@mui/icons-material/Today';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import { useParams, useRouter } from 'next/navigation';

const JobSummary = ({ isFixed = false }) => {
  const router = useRouter();
  const { Id } = useParams()
  return (
    <div
      className={`bg-[#F9F9F9] font-sarabun shadow-lg rounded-lg p-8 w-80 border border-[#D4D4D4] ${
        isFixed ? "fixed top-[340px] right-52" : "relative"
      }`}
    >
      <h2 className="text-lg font-semibold  mb-4">Job Summary</h2>
      <div className="flex flex-col gap-10 text-sm text-gray-700">
        {/* Location */}
        <div className="flex items-start space-x-2">
          <span className="text-2xl"><LocationOnIcon/></span>
          <div>
          <p className="text-[#969696] py-1">location</p>
          <p>
            F12/8A, Golf Crse Rd, DLF Phase 1, Sector 26, Gurugram, Haryana
            122009
          </p>
          </div>
        </div>

        {/* Job Type */}
        <div className="flex items-start space-x-2">
          <span><BusinessCenterIcon/></span>
          <div>
          <p className="text-[#969696] py-1">Job Type:</p>
          <p> Intern </p>
          </div>
        </div>

        {/* Date Posted */}
        <div className="flex items-start space-x-2">
          <span><CalendarMonthIcon/></span>
          <div>
          <p className="text-[#969696] py-1">Date Posted:</p>
          <p>  1 month ago</p>
          </div>
        </div>

        {/* Experience */}
        <div className="flex items-start space-x-2">
          <span><MenuBookIcon/></span>
          <div>
          <p className="text-[#969696] py-1">Experience:</p>
          <p> 1-3 years</p>
          </div>
        </div>

        {/* Working Hours */}
        <div className="flex items-start space-x-2">
          <span><AccessTimeIcon/></span>
          <div>
          <p className="text-[#969696] py-1">Working Hours:</p>
          <p> 9 AM - 6 PM</p>
          </div>
        </div>

        {/* Working Days */}
        <div className="flex items-start space-x-2">
          <span><TodayIcon/></span>
          <div>
          <p className="text-[#969696] py-1">Working Days:</p>
          <p>Weekly :5 days</p>
          <p>Weekends : Saturday, Sunday</p>
          </div>
        </div>

        {/* Vacancy */}
        <div className="flex items-start space-x-2">
          <span><EventSeatIcon/></span>
          <div>
          <p className="text-[#969696] py-1">Vacancy:</p>
          <p>No. of Vacancy : 3</p>
          </div>
        </div>
      </div>

      {/* Apply Now Button */}
      <div className="mt-12 text-center">
      <button className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 nav-apply-now-button w-28 lg:w-36 font-bold"
       onClick={() => router.push(`/career-page/apply-form?id=${Id}`)}>
        Apply Now
      </button>
      </div>

      {/* View All Jobs Link */}
      <div className="mt-6 text-center">
        <a href="#" className="text-blue-500 hover:underline text-sm">
          View all jobs
        </a>
      </div>
    </div>
  );
};

export default JobSummary;
