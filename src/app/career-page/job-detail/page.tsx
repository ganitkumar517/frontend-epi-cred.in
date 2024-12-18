'use client'

import React from 'react'
import JobDetailBanner from '../../../components/career-page/JobDetailBanner'
import jobDetailsData from "../../../constants/jobDetails.json";
import JobSummary from '../../../components/career-page/JobSummary';
import { useRouter } from 'next/navigation';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';


const JobDetail = () => {
  const router = useRouter();
  const searchParams = new URLSearchParams(window.location.search);
  const id = searchParams.get("id");

  const job = jobDetailsData.find((job) => job.id === id);

  if (!job) {
    return <div>Job not found</div>;
  }
    
  return (
    <div>
      <Nav>
      
      <JobDetailBanner jobDetails={job}/>
      <div className='flex justify-between px-52 pt-10 '>
        <div >
          <h1 className='text-4xl font-bold text-[#4479CE] pb-16'>{job.title}</h1>
          {job.headers.map((header, index) => (
            <div key={index} className="mb-20">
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
       <button className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 nav-apply-now-button w-28 lg:w-36 font-bold"
       onClick={() => router.push(`/career-page/apply-form?id=${id}`)}
>
        Apply Now
      </button>
        </div>
        <div>
          <JobSummary/>
        </div>
      </div>
  <Footer/>
   </Nav>
    </div>
  )
}

export default JobDetail
