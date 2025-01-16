import React from "react";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import { useParams, useRouter } from "next/navigation";
import dayjs from "dayjs";

const JobSummary = ({ isFixed = false, job }: any) => {
  const router = useRouter();
  const { Id } = useParams();
  return (
    <div
      className={`bg-[#F9F9F9] font-sarabun shadow-lg rounded-lg p-8 lg:w-80 w-[250px] border border-[#D4D4D4] ${
        isFixed ? "fixed top-[340px] right-52" : "relative"
      }`}
    >
      <h2 className="text-lg font-semibold  mb-4">Job Summary</h2>
      <div className="flex flex-col gap-10 text-sm text-gray-700">
        {/* Location */}
        <div className="flex items-start space-x-2">
          <span className="text-2xl">
            <LocationOnIcon />
          </span>
          <div>
            <p className="text-[#969696] py-1">Location</p>
            <p>{job.location}</p>
          </div>
        </div>

        {/* Job Type */}
        <div className="flex items-start space-x-2">
          <span>
            <BusinessCenterIcon />
          </span>
          <div>
            <p className="text-[#969696] py-1">Job Type:</p>
            <p> {job.jobType} </p>
          </div>
        </div>
        <div className="flex items-start space-x-2">
          <span>
            <BusinessCenterIcon />
          </span>
          <div>
            <p className="text-[#969696] py-1">Job Title:</p>
            <p>{job.jobTitle}</p>
          </div>
        </div>

        {/* Date Posted */}
        <div className="flex items-start space-x-2">
          <span>
            <CalendarMonthIcon />
          </span>
          <div>
            <p className="text-[#969696] py-1">Date Posted:</p>
            <p>{dayjs(job.datePosted).format("DD MMMM YYYY")}</p>
          </div>
        </div>

        {/* Experience */}
        <div className="flex items-start space-x-2">
          <span>
            <MenuBookIcon />
          </span>
          <div>
            <p className="text-[#969696] py-1">Experience:</p>
            <p>{job.experience} </p>
          </div>
        </div>

        {/* Vacancy */}
        <div className="flex items-start space-x-2">
          <span>
            <EventSeatIcon />
          </span>
          <div>
            <p className="text-[#969696] py-1">Vacancy:</p>
            <p>{job.vacancy}</p>
          </div>
        </div>
      </div>

      {/* Apply Now Button */}
      <div className="mt-12 text-center">
        <button
          className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10  w-[150px] lg:w-36 font-bold"
          onClick={() => router.push(`/career/apply-form?id=${Id}`)}
        >
          Apply Now
        </button>
      </div>

      {/* View All Jobs Link */}
      <div className="mt-6 text-center cursor-pointer">
        <a
          className="text-blue-500 hover:underline text-sm"
          onClick={() => router.push("/career")}
        >
          View all jobs
        </a>
      </div>
    </div>
  );
};

export default JobSummary;
