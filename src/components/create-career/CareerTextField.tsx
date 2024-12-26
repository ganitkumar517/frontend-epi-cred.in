'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { TextField, Button } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup'; // Import Yup for validation

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import "react-quill/dist/quill.snow.css";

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
  const formik = useFormik({
    initialValues: {
      jobType: '',
      experience: '',
      location: '',
      datePosted: '',
      jobTitle: '',
      vacancy: '',
    },
    validationSchema: Yup.object({
      jobType: Yup.string().required('Job Type is required'),
      experience: Yup.string().required('Experience is required'),
      location: Yup.string().required('Location is required'),
      datePosted: Yup.date().required('Date Posted is required').typeError('Invalid date'),
      jobTitle: Yup.string().required('Job Title is required'),
      vacancy: Yup.number()
        .required('Vacancy is required')
        .positive('Vacancy must be a positive number')
        .integer('Vacancy must be an integer'),
    }),
    onSubmit: (values) => {
      console.log('Form Data:', values);
    },
  });

  return (
    <div className='flex flex-col justify-center items-center py-12'>
      <h1 className='text-[#3A3A3A] text-3xl py-7'>Fill the details to post the post.</h1>
      <form onSubmit={formik.handleSubmit} className='p-6 w-full max-w-4xl'>
        <p className='text-[#02347D] text-base py-2 font-semibold'>Requirements</p>
        <ReactQuill
          placeholder='Eg. I am applying to a Masters in Computer Science in Stanford....'
          formats={formats}
          modules={modules}
          className="h-[400px]"
        />
        <div className="flex flex-col md:flex-row flex-wrap lg:justify-center gap-6 py-6 mt-20 w-full rounded-2xl shadow-lg" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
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
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Experience<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Experience"
                variant="outlined"
                {...formik.getFieldProps('experience')}
                error={formik.touched.experience && Boolean(formik.errors.experience)}
                helperText={formik.touched.experience && formik.errors.experience}
              />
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
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Date Posted<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Date Posted"
                variant="outlined"
                {...formik.getFieldProps('datePosted')}
                error={formik.touched.datePosted && Boolean(formik.errors.datePosted)}
                helperText={formik.touched.datePosted && formik.errors.datePosted}
              />
            </div>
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
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">No. of Vacancy<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Vacancy"
                variant="outlined"
                {...formik.getFieldProps('vacancy')}
                error={formik.touched.vacancy && Boolean(formik.errors.vacancy)}
                helperText={formik.touched.vacancy && formik.errors.vacancy}
              />
            </div>
          </div>
        </div>
        <div className='flex justify-center mt-6'>
        <button
            className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold   hover:scale-105 transition-custom"
          >
            Go Back
          </button>

        </div>
      </form>
    </div>
  );
};

export default CareerTextField;
