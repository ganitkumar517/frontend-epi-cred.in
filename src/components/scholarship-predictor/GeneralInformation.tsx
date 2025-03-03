'use client'
import Image from 'next/image';
import React from 'react';
import Information from "../../../public/tools/information.svg";

const GeneralInformation = ({ formik }: { formik: any }) => {

  return (
    <div className='flex flex-col justify-center py-12'>
      <div className='flex gap-3 px-64 py-3'>
        <h1 className='text-4xl text-[#02347D] font-bold'>General Information</h1>
        <Image src={Information} alt="gen inform" />
      </div>
      <div className='flex justify-center gap-24'>
        <div className='grid grid-cols-2 gap-6 gap-x-14 py-4'>
          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Full Name</label>
            <input
              type="text"
              id="fullName"
              {...formik.getFieldProps('fullName')}
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            />
            {formik.touched.fullName && formik.errors.fullName && (
              <div className="text-red-500 text-sm">{formik.errors.fullName}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Mobile Number</label>
            <input
              type="text"
              id="mobileNumber"
              {...formik.getFieldProps('mobileNumber')}
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            />
            {formik.touched.mobileNumber && formik.errors.mobileNumber && (
              <div className="text-red-500 text-sm">{formik.errors.mobileNumber}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Target Year</label>
            <select
              id="targetYear"
              {...formik.getFieldProps('targetYear')}
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            >
              <option value="" label="Select year" />
              <option value="2025" label="2025" />
              <option value="2026" label="2026" />
            </select>
            {formik.touched.targetYear && formik.errors.targetYear && (
              <div className="text-red-500 text-sm">{formik.errors.targetYear}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Target Course</label>
            <select
              id="targetCourse"
              {...formik.getFieldProps('targetCourse')}
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            >
              <option value="" label="Select Course" />
              <option value="MBA" label="MBA" />
              <option value="MCA" label="MCA" />
              <option value="BTECH" label="BTECH" />
              <option value="BCA" label="BCA" />
            </select>
            {formik.touched.targetCourse && formik.errors.targetCourse && (
              <div className="text-red-500 text-sm">{formik.errors.targetCourse}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Email</label>
            <input
              type="email"
              id="email"
              {...formik.getFieldProps('email')}
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
              placeholder='rahulsharma45@gmail.com'
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-sm">{formik.errors.email}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Gender</label>
            <select
              id="gender"
              {...formik.getFieldProps('gender')}
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            >
              <option value="" label="Select Gender" />
              <option value="male" label="Male" />
              <option value="female" label="Female" />
            </select>
            {formik.touched.gender && formik.errors.gender && (
              <div className="text-red-500 text-sm">{formik.errors.gender}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Target Country</label>
            <select
              id="targetCountry"
              {...formik.getFieldProps('targetCountry')}
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            >
              <option value="" label="Select Country" />
              <option value="India" label="India" />
              <option value="USA" label="USA" />
            </select>
            {formik.touched.targetCountry && formik.errors.targetCountry && (
              <div className="text-red-500 text-sm">{formik.errors.targetCountry}</div>
            )}
          </div>

          <div className="h-20">
            <label className="block mb-2 text-base font-sarabun text-[#02347D]">Looking for scholarship before education loan?</label>
            <select
              id="scholarship"
              {...formik.getFieldProps('scholarship')}
              className="bg-gray-50 border border-gray-300 text-[#969696] text-base rounded-lg block w-[350px] h-[50px] outline-none px-2"
            >
              <option value="" label="Select option" />
              <option value="yes" label="Yes" />
              <option value="no" label="No" />
            </select>
            {formik.touched.scholarship && formik.errors.scholarship && (
              <div className="text-red-500 text-sm">{formik.errors.scholarship}</div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default GeneralInformation;
