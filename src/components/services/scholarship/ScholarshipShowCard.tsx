import React from 'react';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Tooltip } from '@mui/material';

const ScholarshipShowCard = ({ scholarships }: { scholarships: any }) => {
  // Extract eligible courses dynamically
  const eligibleCourses = Object.entries({
    STEM: scholarships.STEM,
    Humanities: scholarships.Humanities,
    Business: scholarships.Business,
    HealthSciences: scholarships.HealthSciences,
    Law: scholarships.Law,
  })
    .filter(([_, value]) => value === "Yes")
    .map(([key]) => key);

  return (
    <div className="flex justify-center lg:px-36 px-4 md:px-16">
      {/* Center and add padding for mobile */}
      <div className="w-full md:h-[350px] border-gradient rounded-2xl border bg-[#F7FAFF]">
        <div
          className="md:w-[380px] w-[280px] h-[36px] p-2 rounded-[8px_0px_45px_0px] shadow-lg"
          style={{
            background: 'linear-gradient(89.66deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)',
          }}
        >
          <p className="text-[#3A3A3A] text-sm md:text-base font-semibold">
            Provided by {scholarships.sourceCategory}
          </p>
        </div>

        <div className="sm:p-6 p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h1 className="text-xl  text-[#02347D] font-bold">
              {scholarships.title}
            </h1>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-28 items-start pt-4">
            <div className="w-full md:w-52 text-start">
              <p className="text-sm md:text-base text-[#969696]">Benefits Worth</p>
              <p className="text-base text-[#3A3A3A] font-bold">
        {scholarships.TuitionFeesCoverage}{' '}
        <Tooltip
            title={
                scholarships.TuitionFeesCoverage === '50%' || scholarships.TuitionFeesCoverage === '100%'
                    ? `Covers ${scholarships.TuitionFeesCoverage} of Tuition Fees (${scholarships.Frequency})`
                    : `${scholarships.TuitionFeesCoverage} (${scholarships.Frequency})`
            }
            arrow
        >
            <InfoOutlinedIcon
               fontSize="small" sx={{ color: '#757575', marginLeft: '0.rem', cursor: 'pointer' }}
            />
        </Tooltip>
    </p>
            </div>
            <div className="w-full md:w-52 text-start">
              <p className="text-sm md:text-base text-[#969696]">Deadline</p>
              <p className="text-base  text-[#3A3A3A] font-bold">
                {scholarships.deadline}
              </p>
            </div>
            <div className="w-full md:w-52 text-start">
              <p className="text-sm md:text-base text-[#969696]">Special Restriction</p>
              <p className="text-base text-[#3A3A3A] font-bold">
                {scholarships.specialRestrictions}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-28 items-start pt-4">
            <div className="w-full md:w-52 text-start">
              <p className="text-sm md:text-base text-[#969696]">Scholarship Type</p>
              <p className="text-base  text-[#3A3A3A] font-bold">
                {scholarships.scholarshipType}
              </p>
            </div>
            <div className="w-full md:w-52 text-start">
              <p className="text-sm md:text-base text-[#969696]">Course</p>
              <p className="text-base  text-[#3A3A3A] font-bold">
                {scholarships.courseLevel}
              </p>
            </div>
           
            <div className="flex flex-col justify-between">
              <p className="text-sm md:text-base text-[#757575]">Country</p>
              <div className="text-base  text-[#3A3A3A] font-bold flex items-center">
                {scholarships.country}
                {/* Add Tooltip Icon */}
                {scholarships.NotApplicableinCountries &&
                  scholarships.NotApplicableinCountries !== 'None' && (
                    <Tooltip
                      title={`Not applicable in: ${scholarships.NotApplicableinCountries}`}
                      arrow
                    >
                      <InfoOutlinedIcon
                        fontSize="small"
                        sx={{ color: '#757575', marginLeft: '0.5rem', cursor: 'pointer' }}
                      />
                    </Tooltip>
                  )}
              </div>
            </div>
          </div>

          <div className="w-full text-start pt-5">
              <p className="text-sm md:text-base text-[#969696]">Eligible Courses</p>
              <p className="text-base text-[#3A3A3A] font-bold">
                {eligibleCourses.length > 0 ? eligibleCourses.join(', ') : 'None'}
              </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipShowCard;
