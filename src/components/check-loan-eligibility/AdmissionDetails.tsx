import React, { useMemo } from 'react';
import { useFormik } from 'formik';
import { TextField, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  country: Yup.string()
    .required('Country is required'),
  course: Yup.string()
    .required('Course is required'),
  intake: Yup.string()
    .required('Intake is required'),
  university: Yup.string()
    .required('University is required'),
  admissionStatus: Yup.string()
    .required('Admission Status is required'),
});

interface AdmissionDetailsFormValues {
  country: string;
  course: string;
  intake: string;
  university: string;
  admissionStatus: string;
}

const AdmissionDetails = ({ onNext, details, setDetails }: { onNext: () => void, details: any, setDetails: any }) => {
  // Initialize Formik
  const initialValues = useMemo(() => {
    const defaultValues = {
      country: '',
      course: '',
      intake: '',
      university: '',
      admissionStatus: '',
    };
    return details ? details : defaultValues;
  }, [details]);

  // Initialize Formik
  const formik = useFormik<AdmissionDetailsFormValues>({
    initialValues,
    validationSchema, // Attach your validation schema here
    onSubmit: (values) => {
      console.log('Form values:', values);
      setDetails((prev: any) => ({
        ...prev,
        ...values,
      }))
      onNext(); // Call the onNext prop after form submission
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className='flex flex-col items-center'>
      <div className='flex gap-56'>
        <div className='flex flex-col gap-6 py-4'>
          {/* Country */}
          <FormControl fullWidth className='h-20' >
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Country</label>
            <TextField
              id="country"
              name="country"
              placeholder="Country"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] outline-none px-2"
              value={formik.values.country}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.country && Boolean(formik.errors.country)}

            />
            {formik.touched.country && formik.errors.country && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.country}</p>
            )}
          </FormControl>

          {/* Course */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Course</label>
            <Select
              labelId="course-label"
              id="course"
              name="course"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] outline-none px-2"
              value={formik.values.course}
              onChange={formik.handleChange}
              placeholder="Course"
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.course && Boolean(formik.errors.course)}
            >
              <MenuItem value="" disabled><em>Select Course</em></MenuItem>
              <MenuItem value="UG">UG</MenuItem>
              <MenuItem value="PG">PG</MenuItem>
            </Select>
            {formik.touched.course && formik.errors.course && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.course}</p>
            )}
          </FormControl>

          {/* Target Intake */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Target Intake</label>
            <Select
              labelId="intake-label"
              id="intake"
              name="intake"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] outline-none px-2"
              value={formik.values.intake}
              onChange={formik.handleChange}
              placeholder="Target Intake"
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.intake && Boolean(formik.errors.intake)}
            >
              <MenuItem value="" disabled><em>Select Target Intake</em></MenuItem>
              <MenuItem value="Fall">Fall</MenuItem>
              <MenuItem value="Spring">Spring</MenuItem>
            </Select>
            {formik.touched.intake && formik.errors.intake && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.intake}</p>
            )}
          </FormControl>
        </div>

        <div className='flex flex-col gap-6 py-4'>
          {/* University */}
          <FormControl fullWidth className='h-20'>
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">University</label>
            <TextField
              id="university"
              name="university"
              placeholder="University"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] outline-none px-2"
              value={formik.values.university}
              onChange={formik.handleChange}
              error={formik.touched.university && Boolean(formik.errors.university)}

              onBlur={formik.handleBlur}
            />
            {formik.touched.university && formik.errors.university && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.university}</p>
            )}
          </FormControl>

          {/* Admission Status */}
          <FormControl fullWidth className='h-20' variant="outlined">
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Admission Status</label>
            <Select
              labelId="admission-status-label"
              id="admissionStatus"
              name="admissionStatus"
              className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg block w-[350px] outline-none px-2"
              value={formik.values.admissionStatus}
              onChange={formik.handleChange}
              placeholder="Admission Status"
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.admissionStatus && Boolean(formik.errors.admissionStatus)}
            >
              <MenuItem value="" disabled><em>Select Status</em></MenuItem>
              <MenuItem value="Admitted">Admitted</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
            </Select>
            {formik.touched.admissionStatus && formik.errors.admissionStatus && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.admissionStatus}</p>
            )}
          </FormControl>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="shin bg-custom-effect p-2 w-[310px] text-xl rounded-10 mt-16 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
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

export default AdmissionDetails;
