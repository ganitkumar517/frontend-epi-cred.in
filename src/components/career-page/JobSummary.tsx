import React from "react";

const JobSummary = ({ isFixed = false }) => {
  return (
    <div
      className={`bg-[#F9F9F9] shadow-lg rounded-lg p-8 w-80 border border-[#D4D4D4] ${
        isFixed ? "fixed top-20 right-10" : "relative"
      }`}
    >
      <h2 className="text-lg font-semibold mb-4">Job Summary</h2>
      <div className="space-y-4 text-sm text-gray-700">
        {/* Location */}
        <div className="flex items-start space-x-2">
          <span>📍</span>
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
          <span>💼</span>
          <div>
          <p className="text-[#969696] py-1">Job Type:</p>
          <p> Intern </p>
          </div>
        </div>

        {/* Date Posted */}
        <div className="flex items-start space-x-2">
          <span>📅</span>
          <div>
          <p className="text-[#969696] py-1">Date Posted:</p>
          <p>  1 month ago</p>
          </div>
        </div>

        {/* Experience */}
        <div className="flex items-start space-x-2">
          <span>📖</span>
          <div>
          <p className="text-[#969696] py-1">Experience:</p>
          <p> 1-3 years</p>
          </div>
        </div>

        {/* Working Hours */}
        <div className="flex items-start space-x-2">
          <span>⏰</span>
          <div>
          <p className="text-[#969696] py-1">Working Hours:</p>
          <p> 9 AM - 6 PM</p>
          </div>
        </div>

        {/* Working Days */}
        <div className="flex items-start space-x-2">
          <span>📆</span>
          <div>
          <p className="text-[#969696] py-1">Working Hours:</p>
          <p> 9 AM - 6 PM</p>
          </div>
          
          <p>
            <strong>Working Days:</strong> Monday-Friday <br />
            <strong>Weekends:</strong> Saturday, Sunday
          </p>
        </div>

        {/* Vacancy */}
        <div className="flex items-start space-x-2">
          <span>👥</span>
          <p>
            <strong>Vacancy:</strong> 3 positions
          </p>
        </div>
      </div>

      {/* Apply Now Button */}
      <div className="mt-6 text-center">
        <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
          Apply Now
        </button>
      </div>

      {/* View All Jobs Link */}
      <div className="mt-4 text-center">
        <a href="#" className="text-blue-500 hover:underline text-sm">
          View all jobs
        </a>
      </div>
    </div>
  );
};

export default JobSummary;
