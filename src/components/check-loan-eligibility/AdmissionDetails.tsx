import React, { useMemo } from 'react';
import { useFormik } from 'formik';
import { TextField, Select, MenuItem, FormControl } from '@mui/material';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  country: Yup.string().required('Country is required'),
  course: Yup.string().required('Course is required'),
  intake: Yup.string().required('Intake is required'),
  university: Yup.string().required('University is required'),
  admissionStatus: Yup.string().required('Admission Status is required'),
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

  const formik = useFormik<AdmissionDetailsFormValues>({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
    
      setDetails((prev: any) => ({
        ...prev,
        ...values,
      }));
      onNext(); // Call the onNext prop after form submission
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col items-center w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 lg:gap-40 w-full max-w-4xl">
        <div className="flex flex-col gap-6 py-4">
          {/* Country */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">Target Country</label>
            <Select
             id="country"
              name="country"
              className="bg-gray-50  text-base rounded-lg w-full outline-none px-2"
              value={formik.values.country}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.country && Boolean(formik.errors.country)}
            >
              <MenuItem value="" disabled>
                <em>Select Country</em>
              </MenuItem>
              <MenuItem value="Aus">Australia</MenuItem>
              <MenuItem value="Uk">UK</MenuItem>
              <MenuItem value="Canada">Canada</MenuItem>
              <MenuItem value="France">France</MenuItem>
              <MenuItem value="Germany">Germany</MenuItem>
              <MenuItem value="Ireland">Ireland</MenuItem>
              <MenuItem value="USA">USA</MenuItem>
              <MenuItem value="Japan">Japan</MenuItem>
              <MenuItem value="Others">Others</MenuItem>
            </Select>
            {formik.touched.country && formik.errors.country && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.country}</p>
            )}
          </FormControl>

          {/* Course */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">Target Course</label>
            <Select
              id="course"
              name="course"
              className="bg-gray-50  text-base rounded-lg w-full outline-none px-2"
              value={formik.values.course}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.course && Boolean(formik.errors.course)}
            >
              <MenuItem value="" disabled>
                <em>Select Course</em>
              </MenuItem>
              <MenuItem value="UG">UG</MenuItem>
              <MenuItem value="PG">PG</MenuItem>
            </Select>
            {formik.touched.course && formik.errors.course && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.course}</p>
            )}
          </FormControl>

          {/* Intake */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">Target Intake</label>
            <Select
              id="intake"
              name="intake"
              className="bg-gray-50  text-base rounded-lg w-full outline-none px-2"
              value={formik.values.intake}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.intake && Boolean(formik.errors.intake)}
            >
              <MenuItem value="" disabled>
                <em>Select Target Intake</em>
              </MenuItem>
              <MenuItem value="Fall">Fall</MenuItem>
              <MenuItem value="Spring">Spring</MenuItem>
            </Select>
            {formik.touched.intake && formik.errors.intake && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.intake}</p>
            )}
          </FormControl>
        </div>

        <div className="flex flex-col gap-6 py-4">
          {/* University */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">Target University</label>
            <TextField
              id="university"
              name="university"
              placeholder="University"
              variant="outlined"
              className="bg-gray-50 border border-gray-300 text-base rounded-lg w-full outline-none "
              value={formik.values.university}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.university && Boolean(formik.errors.university)}
            />
            {formik.touched.university && formik.errors.university && (
              <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.university}</p>
            )}
          </FormControl>

          {/* Admission Status */}
          <FormControl fullWidth className="h-20">
            <label className="block mb-2 text-base font-regular text-[#02347D]">Admission Status</label>
            <Select
              id="admissionStatus"
              name="admissionStatus"
              className="bg-gray-50  text-base rounded-lg w-full outline-none px-2"
              value={formik.values.admissionStatus}
              onChange={formik.handleChange}
              displayEmpty
              onBlur={formik.handleBlur}
              error={formik.touched.admissionStatus && Boolean(formik.errors.admissionStatus)}
            >
              <MenuItem value="" disabled>
                <em>Select Status</em>
              </MenuItem>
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
        className="bg-custom-effect p-3 w-full max-w-md text-xl rounded-lg mt-8 text-white font-bold hover:scale-105 transition-transform"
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
