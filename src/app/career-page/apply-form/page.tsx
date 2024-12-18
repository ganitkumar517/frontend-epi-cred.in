'use client'

import Footer from '@/components/common/Footer';
import Nav from '@/components/common/Nav';
import { useRouter } from 'next/navigation';
import React from 'react'


const ApplyForm = () => {
    const router = useRouter();
   
  return (
    <Nav>
    <div className="max-w-2xl mx-auto p-6 bg-white">
    <h2 className="text-3xl font-bold mb-6 text-[#02347D]">
      SUBMIT YOUR APPLICATION
    </h2>

    {/* Form */}
    <form className="space-y-4">
      {/* Resume/CV Upload */}
      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
          Resume/CV <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Full Name */}
      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
          Full name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter name here"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Email */}
      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          placeholder="Enter email here"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Current Location */}
      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
          Current location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current location"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Current Company */}
      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
          Current company
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <h2 className="text-3xl font-bold mb-6 text-[#02347D]">
     SOCIAL LINKS
    </h2>

    <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
         linkedIn URL <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
          Github URL
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
         Portfolio URL
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <h2 className="text-3xl font-bold mb-6 text-[#02347D]">
     GENERIC DETAILS
    </h2>

    <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
        Experience (in months) <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
         College
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
        Current CTC
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
        Expected CTC
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
        Notice Periods
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex items-center">
        <label className="w-1/4 text-[#02347D] font-semibold">
        Willing to come to office location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter current company"
          className="w-3/4 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Submit Button */}
      <div className="text-right">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
        >
          Submit
        </button>
      </div>
    </form>
  </div>
    <Footer/>
    </Nav>
  )
}

export default ApplyForm
