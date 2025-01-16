import React, { useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, FormControl } from '@mui/material';
import Link from 'next/link';
import ExamField from './ExamField';

// Validation schema using Yup
const validationSchema = Yup.object({
  tenthMarks: Yup.number()
    .required('10th Marks are required')
    .positive('Marks must be positive')
    .max(100, 'Cannot exceed 100'),
  twelfthMarks: Yup.number()
    .required('12th Marks are required')
    .positive('Marks must be positive')
    .max(100, 'Cannot exceed 100'),
    ugMarks: Yup.number()
    .nullable() 
    .notRequired() 
    .test(
      'is-positive-or-null',
      'Marks must be positive',
      (value) => value === null || (value !== undefined && value > 0) 
    )
    .max(100, 'Cannot exceed 100'),
  pgMarks: Yup.number()
    .nullable() 
    .notRequired() 
    .test(
      'is-positive-or-null',
      'Marks must be positive',
      (value) => value === null || (value !== undefined && value > 0) 
    )
    .max(100, 'Cannot exceed 100'),
});

interface AcademicDetailsFormValues {
  tenthMarks: number;
  twelfthMarks: number;
  ugMarks: string;
  pgMarks: number;
}

const AcademicDetails = ({ onNext, details, setDetails }: { onNext: () => void; details: any; setDetails: any }) => {
  const initialValues = useMemo(() => {
    const defaultValues = {
      tenthMarks: '',
      twelfthMarks: '',
      ugMarks: '',
      pgMarks: '',
    };
    return details ? details : defaultValues;
  }, [details]);

  const formik = useFormik<AcademicDetailsFormValues>({
    initialValues: initialValues,
    validationSchema,
    onSubmit: (values) => {
     
      setDetails((prev: any) => ({
        ...prev,
        ...values,
      }));
      onNext(); // Navigate to the next step after form submission
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className='flex flex-col items-center'>
      <div className='flex flex-col-reverse justify-between md:flex-row gap-8 lg:gap-40 w-full '>
        <div className='flex flex-col gap-6 py-4 w-full'>
          {/* 10th Marks */}
          <FormControl fullWidth>
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
              10th Marks (Percentage)
            </label>
            <TextField
              id="tenthMarks"
              name="tenthMarks"
              placeholder="10th Marks (Percentage)"
              variant="outlined"
              type='number'
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg outline-none "
              value={formik.values.tenthMarks || ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.tenthMarks && Boolean(formik.errors.tenthMarks)}
            />
            {formik.touched.tenthMarks && formik.errors.tenthMarks && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.tenthMarks}</p>
            )}
          </FormControl>

          {/* 12th Marks */}
          <FormControl fullWidth>
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
              12th Marks (Percentage)
            </label>
            <TextField
              id="twelfthMarks"
              name="twelfthMarks"
              placeholder="12th Marks (Percentage)"
              variant="outlined"
              type='number'
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg outline-none "
              value={formik.values.twelfthMarks || ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.twelfthMarks && Boolean(formik.errors.twelfthMarks)}
            />
            {formik.touched.twelfthMarks && formik.errors.twelfthMarks && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.twelfthMarks}</p>
            )}
          </FormControl>

          {/* UG Marks */}
         
        </div>
        <div className='flex flex-col gap-6 py-4 w-full'>
        <FormControl fullWidth>
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
              UG Marks (Percentage)
            </label>
            <TextField
              id="ugMarks"
              name="ugMarks"
              type='number'
              placeholder="UG Marks (Percentage)"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg outline-none "
              value={formik.values.ugMarks || ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.ugMarks && Boolean(formik.errors.ugMarks)}
            />
            {formik.touched.ugMarks && formik.errors.ugMarks && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.ugMarks}</p>
            )}
          </FormControl>

          {/* PG Marks */}
          <FormControl fullWidth>
            <label className="block mb-2 text-base font-sarabun font-regular text-[#02347D]">
              PG Marks (Percentage)
            </label>
            <TextField
              id="pgMarks"
              name="pgMarks"
              type='number'
              placeholder="PG Marks (Percentage)"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg outline-none f"
              value={formik.values.pgMarks || ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.pgMarks && Boolean(formik.errors.pgMarks)}
            />
            {formik.touched.pgMarks && formik.errors.pgMarks && (
              <p className="text-[#d32f2f] pl-4 text-xs">{formik.errors.pgMarks}</p>
            )}
          </FormControl>
        <div className='pt-3 w-full '>
          <Link href="/gpa-calculator">
            <p className='underline text-blue-700'>Click to GPA/CGPA to Percentage calculator</p>
          </Link>
        </div>
        </div>
      </div>

      <div>
        <ExamField/>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-custom-effect p-2 w-full max-w-xs text-xl rounded-10 mt-16 text-white font-bold hover:scale-105 transition-custom"
      >
        Next
      </button>

      <style>{`
        .MuiInputBase-root.MuiOutlinedInput-root {
          border-radius: 8px;
        }
      `}</style>
    </form>
  );
};

export default AcademicDetails;
