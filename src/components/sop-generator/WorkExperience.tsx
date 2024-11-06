import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg';
import Image from 'next/image';
import { TextField, Select, MenuItem, SelectChangeEvent } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const WorkExperience = ({ onNext, onPrevious, setData, data }: { onNext: () => void, onPrevious: () => void, setData: any, data: any }) => {
  const [showExperienceForm, setShowExperienceForm] = useState(data?.WorkExperience?.length ? 'Yes' : 'No');
  const [experiences, setExperiences] = useState(data?.WorkExperience || []);

  const formik = useFormik({
    initialValues: {
      companyName: '',
      skillsLearned: '',
      jobTitle: '',
      jobDescription: '',
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      companyName: Yup.string().required('Company Name is required'),
      skillsLearned: Yup.string().required('Skills Learned are required'),
      jobTitle: Yup.string().required('Job Title is required'),
      jobDescription: Yup.string().required('Job Description is required'),
    }),
    onSubmit: (values) => {
      setExperiences([...experiences, values]);
      formik.resetForm();
    },
  });

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const selectedValue = event.target.value as 'Yes' | 'No';
    setShowExperienceForm(selectedValue);
  };

  const deleteExperience = (index: number) => {
    const updatedExperiences = experiences.filter((_: any, expIndex: number) => expIndex !== index);
    setExperiences(updatedExperiences);
  };

  const submitData = () => {
    if (showExperienceForm === 'Yes') {
      if (formik.values.companyName) {
        setExperiences([...experiences, formik.values]);
        onNext();
      } else {
        setExperiences([...experiences]);
        onNext();
      }
    } else {
      onNext();
    }
  };

  useEffect(() => {
    setData((prev: any) => ({
      ...prev,
      WorkExperience: [...experiences]
    }))
  }, [experiences])

  return (
    <div className='lg:py-16 py-4 px-4 md:px-16 lg:px-32 max-w-full'>
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl text-[#020238] font-bold">Work Experience</h1>
        <p className="text-[#DA00FF] text-lg flex justify-center py-4 font-semibold">
          Step 5 <span className="text-[#E6E6E6] px-1">of 10</span>
        </p>
      </div>
      <div className='flex justify-center items-center pt-8'>
        <div className=''>
          <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">Have you worked in any professional role? <span className='text-red-700'>*</span></label>
          <Select
            value={showExperienceForm}
            onChange={handleSelectChange}
            className="border border-gray-300 text-[#969696] text-base block w-full lg:w-[860px] h-[50px] outline-none px-2 rounded-2xl"
          >
            <MenuItem value="No">No</MenuItem>
            <MenuItem value="Yes">Yes</MenuItem>
          </Select>
        </div>
      </div>

      {showExperienceForm === 'Yes' && (
        <>
          {experiences.map((exp: any, expIndex: number) => (
            <div key={expIndex} className='flex justify-center gap-24 py-6 ml-0 mt-8 w-full md:max-w-[900px] rounded-2xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
              <div className='flex flex-col gap-6 py-4 w-full px-6'>
                <div>
                  <div className="flex justify-between items-center">
                    <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Company Name*</label>
                    <Image src={Delete} alt="delete" className="mb-2 ml-12 cursor-pointer" onClick={() => deleteExperience(expIndex)} />
                  </div>
                  <p className="bg-gray-50 items-center pt-3 pl-2 border border-gray-300 text-[#3A3A3A] text-base block w-full lg:w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.companyName}</p>
                </div>
                <div>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Skills Learned</label>
                  <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-full lg:w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.skillsLearned}</p>
                </div>
                <div>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Title</label>
                  <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-full lg:w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.jobTitle}</p>
                </div>
                <div>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Description</label>
                  <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-full lg:w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.jobDescription}</p>
                </div>
              </div>
            </div>
          ))}

          <form onSubmit={formik.handleSubmit} >
            <div className='flex justify-center gap-24 py-10 ml-0 mt-8 w-full md:max-w-[900px] rounded-xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
              <div className='flex flex-col gap-6 py-4 w-full px-6'>
                <div className='w-full'>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Company Name*</label>
                  <TextField
                    name="companyName"
                    placeholder="Company Name"
                    value={formik.values.companyName}
                    onChange={formik.handleChange}
                    error={formik.touched.companyName && Boolean(formik.errors.companyName)}
                    helperText={formik.touched.companyName && formik.errors.companyName}
                    className="w-full lg:w-[750px] h-[50px]"
                    variant="outlined"
                  />
                </div>
                <div className='w-full'>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Skills Learned</label>
                  <TextField
                    name="skillsLearned"
                    placeholder="Skills Learned"
                    value={formik.values.skillsLearned}
                    onChange={formik.handleChange}
                    error={formik.touched.skillsLearned && Boolean(formik.errors.skillsLearned)}
                    helperText={formik.touched.skillsLearned && formik.errors.skillsLearned}
                    className="w-full lg:w-[750px] h-[50px]"
                    variant="outlined"
                  />
                </div>
                <div className='w-full'>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Title</label>
                  <TextField
                    name="jobTitle"
                    placeholder="Job Title"
                    value={formik.values.jobTitle}
                    onChange={formik.handleChange}
                    error={formik.touched.jobTitle && Boolean(formik.errors.jobTitle)}
                    helperText={formik.touched.jobTitle && formik.errors.jobTitle}
                    className="w-full lg:w-[750px] h-[50px]"
                    variant="outlined"
                  />
                </div>
                <div className='w-full'>
                  <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Description</label>
                  <TextField
                    placeholder="Job Description"
                    name="jobDescription"
                    value={formik.values.jobDescription}
                    onChange={formik.handleChange}
                    error={formik.touched.jobDescription && Boolean(formik.errors.jobDescription)}
                    helperText={formik.touched.jobDescription && formik.errors.jobDescription}
                    className="w-full lg:w-[750px] h-[50px]"
                    variant="outlined"
                  />
                </div>
              </div>
            </div>
            <div className='md:px-20 md:py-12 p-4'>
              <button type='submit' className="bg-[#91EB8F] text-[#3A3A3A] px-11 py-2 text-base rounded-md font-semibold w-full md:w-auto">
                <AddIcon /> Add Experience
              </button>
            </div>
          </form>
        </>
      )}

      <div className="flex flex-col md:flex-row justify-between mt-8 gap-4 px-6 md:px-32">
        <button
          type="button"
          className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
          onClick={onPrevious}
        >
          <div className="text-gradient">Previous</div>
        </button>
        <button
          onClick={submitData}
          className="shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
        >
          Next
        </button>
      </div>
      <style>{`
      #sop-generator .MuiInputBase-root.MuiOutlinedInput-root{
      border-radius: 16px;
      background-color: #f9fafb;
      }`}</style>
    </div>
  );
};

export default WorkExperience;
