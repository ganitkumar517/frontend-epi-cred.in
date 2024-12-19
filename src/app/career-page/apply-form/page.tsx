'use client'

import Footer from '@/components/common/Footer';
import Nav from '@/components/common/Nav';
import jobDetailsData from "../../../constants/jobDetails.json";
import { useRouter, useParams } from 'next/navigation';
import React from 'react'
import JobDetailBanner from '../../../components/career-page/JobDetailBanner'


const ApplyForm = () => {
   
    

  
   
  return (
    <Nav>
      {/* <JobDetailBanner jobDetailsData={jobDetailsData} /> */}
      
    <div className="max-w-2xl mx-auto p-6 bg-white">
    <h2 className="text-xl font-bold mb-6 text-[#02347D]">
      SUBMIT YOUR APPLICATION
    </h2>

    {/* Form */}
    <form className="space-y-8">
      {/* Resume/CV Upload */}
      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
          Resume/CV <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Full Name */}
      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
          Full name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter name here"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Email */}
      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          placeholder="Enter email here"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Current Location */}
      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D]">
          Current location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current location"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Current Company */}
      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
          Current company
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <h2 className="text-xl font-bold mb-6 text-[#02347D]">
     SOCIAL LINKS
    </h2>

    <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
         linkedIn URL <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
          Github URL
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
         Portfolio URL
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <h2 className="text-xl font-bold mb-6 text-[#02347D]">
     GENERIC DETAILS
    </h2>

    <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
        Experience (in months) <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
         College
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
        Current CTC
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
        Expected CTC
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
        Notice Periods
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center gap-24">
        <label className="w-1/4 text-[#02347D] ">
        Willing to come to office location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-2xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Submit Button */}
      <div className="text-center pt-9">
      <button className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 nav-apply-now-button px-16 font-bold"
>
       Submit Application
      </button>
      </div>
    </form>
  </div>
    <Footer/>
    </Nav>
  )
}

export default ApplyForm
