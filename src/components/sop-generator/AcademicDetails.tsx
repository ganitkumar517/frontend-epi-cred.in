import React, { useState } from 'react';
import { TextField, Button, MenuItem, Select, InputLabel, FormControl, FormHelperText } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Achievements from './Achievements';

const validationSchema = Yup.object({
  highestEducation: Yup.string().required('Highest Education is required'),
  fieldOfStudy: Yup.string().required('Field of Study is required'),
  university: Yup.string().required('University/College Name is required'),
  gpa: Yup.number().required('GPA is required').min(0, 'GPA must be a positive number').max(4, 'GPA cannot exceed 4'),
});

const AcademicDetails = ({ onNext, onPrevious, setData, data }: { onNext: () => void, onPrevious: () => void, setData: any, data: any }) => {
  const [achievement, setAchievement] = useState([]);
  const formik = useFormik({
    initialValues: {
      highestEducation: data?.AcademicDetails?.highestEducation || '',
      fieldOfStudy: data?.AcademicDetails?.fieldOfStudy || '',
      relevantCourses: data?.AcademicDetails?.relevantCourses || '',
      university: data?.AcademicDetails?.university || '',
      gpa: data?.AcademicDetails?.gpa || '',
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      setData((prev: any) => ({
        ...prev,
        AcademicDetails: { ...values, achievement },
      }));
      onNext();
    },
  });

  return (
    <div className="py-8 px-4 md:px-16 lg:px-32 max-w-full">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl text-[#020238] font-bold">Academic Background</h1>
        <p className="text-[#DA00FF] text-lg flex justify-center py-4 font-semibold">
          Step 2 <span className="text-[#E6E6E6] px-1">of 10</span>
        </p>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <div className="flex flex-col md:flex-row flex-wrap lg:justify-center gap-0 lg:gap-6 py-6 mt-4 px-6 w-full rounded-2xl shadow-lg" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
          <div className="flex flex-col gap-6 py-4 w-full lg:w-[350px]">
            <FormControl fullWidth error={formik.touched.highestEducation && Boolean(formik.errors.highestEducation)} className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Highest Education<span className="text-red-700">*</span></label>
              <Select
                placeholder="Select Highest Education"
                className="w-full"
                {...formik.getFieldProps('highestEducation')}
                value={formik.values.highestEducation || 'select'}
              >
                <MenuItem value="select" disabled>Select Highest Education</MenuItem>
                <MenuItem value="High School">High School</MenuItem>
                <MenuItem value="Bachelor's">Bachelor's</MenuItem>
                <MenuItem value="Master's">Master's</MenuItem>
                <MenuItem value="Doctorate (Ph.D.)">Doctorate (Ph.D.)</MenuItem>
                <MenuItem value="Other Professional Degree">Other Professional Degree</MenuItem>
              </Select>
              <FormHelperText>{formik.touched.highestEducation && formik.errors.highestEducation as string}</FormHelperText>
            </FormControl>
            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Field of Study<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="Field of Study"
                variant="outlined"
                {...formik.getFieldProps('fieldOfStudy')}
                error={formik.touched.fieldOfStudy && Boolean(formik.errors.fieldOfStudy)}
                helperText={formik.touched.fieldOfStudy && formik.errors.fieldOfStudy as string}
              />
            </div>
            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Relevant Courses</label>
              <TextField
                className="w-full"
                placeholder="Relevant Courses"
                variant="outlined"
                {...formik.getFieldProps('relevantCourses')}
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 py-4 w-full lg:w-[350px]">
            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">University/College Name<span className="text-red-700">*</span></label>
              <TextField
                className="w-full"
                placeholder="University/College Name"
                variant="outlined"
                {...formik.getFieldProps('university')}
                error={formik.touched.university && Boolean(formik.errors.university)}
                helperText={formik.touched.university && formik.errors.university as string}
              />
            </div>
            <div className="h-20">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">GPA<span className="text-red-700">*</span></label>
              <TextField
                placeholder="GPA"
                className="w-full"
                variant="outlined"
                {...formik.getFieldProps('gpa')}
                error={formik.touched.gpa && Boolean(formik.errors.gpa)}
                helperText={formik.touched.gpa && formik.errors.gpa as string}
                type="number"
                inputProps={{ step: '0.01', min: '0', max: '4' }}
              />
            </div>
          </div>
        </div>

        <div className="py-3">
          <Achievements data={data} setAchievementDetails={setAchievement} />
        </div>

        <div className="flex flex-col md:flex-row justify-between px-4 md:px-16 lg:px-32 mt-8">
          <button
            className="shin bg-white border-gradient p-2 w-full md:w-[180px] mb-4 md:mb-0 rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
            onClick={onPrevious}
          >
            <div className="text-gradient">Back</div>
          </button>
          <button
            type="submit"
            className="shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
          >
            Next
          </button>
        </div>
      </form>
      <style>{`
        #sop-generator .MuiInputBase-root.MuiOutlinedInput-root {
          border-radius: 16px;
        }
      `}</style>
    </div>
  );
};

export default AcademicDetails;
