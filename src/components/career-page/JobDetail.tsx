import React from 'react'
import JobDetailBanner from './JobDetailBanner'
import jobDetails from "../../constants/jobDetails.json";
import JobSummary from './JobSummary';

const JobDetail = () => {
  return (
    <div>
      <JobDetailBanner jobDetails={jobDetails}/>
      <div className='flex '>
        <div >
          <h1 className='text-4xl font-bold text-[#4479CE]'>{jobDetails.title}</h1>
          {jobDetails.headers.map((header, index) => (
        <div key={index} className="mb-6">
          <h2 className="text-2xl font-semibold mb-2 text-[#3A3A3A]">{header.heading}</h2>
          <ul className="list-disc pl-6 text-[#3A3A3A] text-base ">
            {header.points.map((point, pointIndex) => (
              <li key={pointIndex} className="mb-1">
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
        </div>
        <div>
          <JobSummary/>
        </div>
      </div>
    </div>
  )
}

export default JobDetail
