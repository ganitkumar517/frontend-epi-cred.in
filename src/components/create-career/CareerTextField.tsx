'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { TextField } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup'; // Import Yup for validation
import { useCreateCareerMutation } from '@/store/api/homeApi'; 
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["link"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "indent",
  "link",
];

const CareerTextField = () => {
  const [createCareer, { isLoading, isSuccess, isError }] = useCreateCareerMutation();
  const [description, setDescription] = useState('');

  const formik = useFormik({
    initialValues: {
      jobType: '',
      experience: '',
      location: '',
      jobTitle: '',
      vacancy: '',
      description: '',
      branch: '',
    },
    validationSchema: Yup.object({
      jobType: Yup.string().required('Job Type is required'),
      experience: Yup.string().required('Experience is required'),
      location: Yup.string().required('Location is required'),
      jobTitle: Yup.string().required('Job Title is required'),
      branch: Yup.string().required('Job Title is required'),
      vacancy: Yup.number()
        .required('Vacancy is required')
        .positive('Vacancy must be a positive number')
        .integer('Vacancy must be an integer'),
    }),
    onSubmit: async (values) => {
      try {
        const response = await createCareer({ ...values, description }).unwrap();
        console.log('Career created successfully:', response);
        alert('Career created successfully!');
        formik.resetForm();
        setDescription('');
      } catch (error) {
        console.error('Error creating career:', error);
        alert('Failed to create career.');
      }
    },
  });

  return (
    <div className='flex flex-col justify-center items-center py-12'>
      <h1 className='text-[#3A3A3A] text-3xl py-7'>Fill the details to post the job.</h1>
      <form onSubmit={formik.handleSubmit} className='p-6 w-full max-w-4xl'>
        <p className='text-[#02347D] text-base py-2 font-semibold'>Requirements</p>
        <ReactQuill
          placeholder='Eg. I am applying to a Masters in Computer Science in Stanford....'
          formats={formats}
          modules={modules}
          className="h-[400px]"
          value={description}
          onChange={setDescription}
        />
        <div className="flex flex-col md:flex-row flex-wrap lg:justify-center gap-6 py-6 mt-20 w-full rounded-2xl shadow-lg px-6" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
          {/* Left Section */}
          <div className="flex flex-col gap-6 py-4 w-full lg:w-[350px]">
            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Type<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Job Type"
                variant="outlined"
                {...formik.getFieldProps('jobType')}
                error={formik.touched.jobType && Boolean(formik.errors.jobType)}
                helperText={formik.touched.jobType && formik.errors.jobType}
              />
            </div>
            <div className="h-20">
  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">
    Experience<span className="text-red-700">*</span>
  </label>
  <select
    className="w-full border border-gray-300 rounded-md py-4 h-[56px] px-3 text-base text-[#02347D] focus:outline-none focus:ring-2 focus:ring-[#02347D] focus:border-transparent"
    {...formik.getFieldProps('experience')}
  >
    <option value="" disabled>
      Select Experience
    </option>
    <option value="fresher">Fresher</option>
    <option value="1 year">1 year</option>
    <option value="2 year">2 year</option>
    <option value="3 year">3 year</option>
    <option value="4 year">4 year</option>
    <option value="4+ year">4+ year</option>
  </select>
  {formik.touched.experience && formik.errors.experience && (
    <span className="text-red-700 text-sm">{formik.errors.experience}</span>
  )}
</div>

            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Location<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Location"
                variant="outlined"
                {...formik.getFieldProps('location')}
                error={formik.touched.location && Boolean(formik.errors.location)}
                helperText={formik.touched.location && formik.errors.location}
              />
            </div>
          </div>
          {/* Right Section */}
          <div className="flex flex-col gap-6 py-4 w-full lg:w-[350px]">
           
            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Title<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Job Title"
                variant="outlined"
                {...formik.getFieldProps('jobTitle')}
                error={formik.touched.jobTitle && Boolean(formik.errors.jobTitle)}
                helperText={formik.touched.jobTitle && formik.errors.jobTitle}
              />
            </div>
            <div className="h-20">
  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">
    No. of Vacancy<span className="text-red-700">*</span>
  </label>
  <select
    className="w-full border border-gray-300 rounded-md py-2 px-3  h-[56px] text-base text-[#02347D] focus:outline-none focus:ring-2 focus:ring-[#02347D] focus:border-transparent"
    {...formik.getFieldProps('vacancy')}
  >
    <option value="" disabled>
      Select Vacancy
    </option>
    <option value="1">1</option>
    <option value="2">2</option>
    <option value="3">3</option>
    <option value="4">4</option>
  </select>
  {formik.touched.vacancy && formik.errors.vacancy && (
    <span className="text-red-700 text-sm">{formik.errors.vacancy}</span>
  )}
</div>


<div className="h-20">
  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">
   branch<span className="text-red-700">*</span>
  </label>
  <select
    className="w-full border border-gray-300 rounded-md py-2  h-[56px] px-3 text-base text-[#02347D] focus:outline-none focus:ring-2 focus:ring-[#02347D] focus:border-transparent"
    {...formik.getFieldProps('branch')}
  >
    <option value="" disabled>
      Select branch
    </option>
    <option value="engineering">Engineering</option>
    <option value="designer">Designer</option>
    <option value="seo">Seo specialist</option>
    <option value="developer">Developer</option>
  </select>
  {formik.touched.branch && formik.errors.branch && (
    <span className="text-red-700 text-sm">{formik.errors.branch}</span>
  )}
</div>

          </div>
        </div>
        <div className='flex justify-center mt-6'>
          <button
            type="submit"
            className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold hover:scale-105 transition-custom"
            disabled={isLoading}
          >
            {isLoading ? 'Submitting...' : 'Submit'}
          </button>
        </div>
        {isSuccess && <p className="text-green-600 text-center mt-4">Career posted successfully!</p>}
        {isError && <p className="text-red-600 text-center mt-4">Failed to post career. Please try again.</p>}
      </form>
    </div>
  );
};

export default CareerTextField;
