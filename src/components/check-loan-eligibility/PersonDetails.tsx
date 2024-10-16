import React, { useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Checkbox, FormControlLabel, Select, MenuItem } from '@mui/material';

interface Currency {
  code: string;
  countryCode: string;
}
interface FormValues {
  name: string;
  email: string;
  mobileNumber: string;
  countryCode: string;
  agreeTerms: boolean;
}
const currencies: Currency[] = [
  { code: 'IN', countryCode: '+91' },
  // Add more currencies as needed
];

// Validation schema
const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  mobileNumber: Yup.string()
    .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile number is required'),
  agreeTerms: Yup.bool()
    .oneOf([true], 'You must agree to the terms and conditions')
});

const PersonDetails = ({ onNext, details, setDetails }: { onNext: () => void, details: any, setDetails: any }) => {
  // Initialize Formik
  const initialValues = useMemo(() => {
    const defaultValues = {
      name: '',
      email: '',
      mobileNumber: '',
      countryCode: 'IN', // Default country code
      agreeTerms: false,
    };
    return details ? details : defaultValues;
  }, [details]);

  const formik = useFormik<FormValues>({
    initialValues: initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log('Form Values:', values);
      setDetails((prev: any) => ({
        ...prev,
        ...values,
      }))
      onNext(); // Navigate to the next step after form submission
    },
  });
  const renderMenuItem = (currency: Currency) => (
    <MenuItem key={currency.code} value={currency.code} className='flex'>
      <img
        src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
        alt={`${currency.countryCode} flag`}
        style={{ marginRight: "10px", width: "24px", height: "24px" }}
      />
      {currency.countryCode}
    </MenuItem>
  );

  return (
    <div className='flex flex-col justify-center items-center'>
      <form onSubmit={formik.handleSubmit} className='flex flex-col gap-6 py-4'>

        {/* Name */}
        <div>
          <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Name</label>
          <TextField
            id="name"
            name="name"
            variant="outlined"
            fullWidth
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter your name"
            className="w-[350px] h-[50px]"
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Email</label>
          <TextField
            id="email"
            name="email"
            type="email"
            variant="outlined"
            fullWidth
            value={formik.values.email}
            onChange={formik.handleChange}
            placeholder="rahulsharma45@gmail.com"
            className="w-[350px] h-[50px]"
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </div>

        {/* Mobile Number */}
        <div className='h-20'>
          <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Mobile Number</label>
          <div className='flex gap-2'>
            <Select
              labelId="country-code-label"
              id="outlined-select-currency"
              name="countryCode"
              className='w-2/4 h-[56px]'
              value={formik.values.countryCode}
              onChange={formik.handleChange}
            >
              {currencies.map(renderMenuItem)}
            </Select>
            <TextField
              required
              fullWidth
              id="mobileNumber"
              name="mobileNumber"
              className='w-full'
              autoComplete="tel"
              placeholder='Enter Mobile Number'
              value={formik.values.mobileNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.mobileNumber && Boolean(formik.errors.mobileNumber)}
              helperText={formik.touched.mobileNumber}
            />
          </div>
          <p className="text-xs text-[#d32f2f] pl-4">{formik.errors.mobileNumber || formik.errors.mobileNumber}</p>
        </div>

        {/* Terms and Conditions */}
        <div className="flex flex-col pt-6 h-20">
          <FormControlLabel
            control={
              <Checkbox
                id="agreeTerms"
                name="agreeTerms"
                checked={formik.values.agreeTerms}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            }
            label={
              <span className="text-base font-medium text-gray-900 dark:text-gray-300">
                I agree with the{' '}
                <a href="#" className="text-[#02347D] hover:underline dark:text-blue-500">
                  terms and conditions
                </a>.
              </span>
            }
          />
          {formik.touched.agreeTerms && formik.errors.agreeTerms && (
            <p className="text-[#d32f2f] pl-4 text-xs ">{formik.errors.agreeTerms}</p>
          )}
        </div>

        <button
          type="submit"
          className="shin bg-custom-effect p-2 w-[310px] text-xl rounded-10 mt-16 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
        >
          Next
        </button>
      </form>

      <style>{`
        .MuiInputBase-root.MuiOutlinedInput-root {
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default PersonDetails;
