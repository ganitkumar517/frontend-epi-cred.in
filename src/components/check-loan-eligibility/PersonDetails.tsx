import React, { useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Checkbox, FormControlLabel, Select, MenuItem } from '@mui/material';
import { usePostCheckLoanEligibilityMutation } from '@/store/api/toolsApi';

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
    .transform((value) => {
      if (value.startsWith('+91')) {
        return value.replace('+91', '');
      }
      if (value.startsWith('0')) {
        return value.replace('0', '');
      }
      return value;
    })
    .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile number is required'),
  agreeTerms: Yup.bool()
    .oneOf([true], 'You must agree to the terms and conditions'),
});

const PersonDetails = ({ onNext, details, setDetails }: { onNext: () => void, details: any, setDetails: any }) => {
  const [saveData, { isLoading }] = usePostCheckLoanEligibilityMutation();

  // Fetch user data from localStorage if logged in
  const userData = useMemo(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          // Access nested user object
          if (parsedUser?.user && parsedUser?.accessToken) {
            console.log('Parsed user data:', parsedUser.user); // Debug log
            return {
              name: parsedUser.user.name || '',
              email: parsedUser.user.email || '',
              mobileNumber: parsedUser.user.phoneNumber || '',
            };
          }
        } catch (error) {
          console.error('Error parsing user data from localStorage:', error);
        }
      }
      console.log('No user data found in localStorage'); // Debug log
    }
    return null;
  }, []);

  // Initialize Formik
  const initialValues = useMemo(() => {
    const defaultValues = {
      name: '',
      email: '',
      mobileNumber: '',
      countryCode: 'IN', // Default country code
      agreeTerms: false,
    };
    // If user is logged in, prioritize userData
    if (userData) {
      console.log('Using userData for initialValues:', userData); // Debug log
      return {
        ...defaultValues,
        name: userData.name,
        email: userData.email,
        mobileNumber: userData.mobileNumber,
      };
    }
    // If details are passed and have non-empty values, use them
    if (details && (details.name || details.email || details.mobileNumber)) {
      console.log('Using non-empty details:', details); // Debug log
      return {
        ...defaultValues,
        ...details,
      };
    }
    // Otherwise, use default empty values
    console.log('Using default initialValues'); // Debug log
    return defaultValues;
  }, [details, userData]);

  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log('Form submitted with values:', values); // Debug log
      setDetails((prev: any) => ({
        ...prev,
        ...values,
      }));
      onNext();
      saveData({ name: values.name, email: values.email, mobileNumber: values.mobileNumber })
        .then((res) => console.log('API response:', res))
        .catch((err) => console.error('API error:', err));
    },
  });

  const renderMenuItem = (currency: Currency) => (
    <MenuItem key={currency.code} value={currency.code} className='flex'>
      <img
        src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
        alt={`${currency.countryCode} flag`}
        style={{ marginRight: '10px', width: '24px', height: '24px' }}
      />
      {currency.countryCode}
    </MenuItem>
  );

  return (
    <div className='flex flex-col justify-center items-center w-full sm:px-4 xs:px-2'>
      <form onSubmit={formik.handleSubmit} className='flex flex-col gap-6 py-4 px-2 w-full max-w-md'>
        {/* Name */}
        <div>
          <label className='block mb-2 text-base font-sarabun font-regular text-[#02347D]'>
            Name<span className='text-red-500'>*</span>
          </label>
          <TextField
            id='name'
            name='name'
            variant='outlined'
            fullWidth
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder='Enter your name'
            className='h-[50px]'
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
          />
        </div>

        {/* Email */}
        <div>
          <label className='block mb-2 text-base font-sarabun font-regular text-[#02347D]'>
            Email<span className='text-red-500'>*</span>
          </label>
          <TextField
            id='email'
            name='email'
            type='email'
            variant='outlined'
            fullWidth
            value={formik.values.email}
            onChange={formik.handleChange}
            placeholder='rahulsharma45@gmail.com'
            className='h-[50px]'
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </div>

        {/* Mobile Number */}
        <div className='h-20'>
          <label className='block mb-2 text-base font-sarabun font-regular text-[#02347D]'>
            Mobile Number<span className='text-red-500'>*</span>
          </label>
          <div className='flex gap-2'>
            <label id='country-code-label' className='hidden'>
              Country Code
            </label>
            <Select
              labelId='country-code-label'
              id='outlined-select-currency'
              name='countryCode'
              className='md:w-2/5 xs:w-[55%] w-[170px] h-[56px] xs:text-xs text-sm md:text-base'
              value={formik.values.countryCode}
              onChange={formik.handleChange}
            >
              {currencies.map(renderMenuItem)}
            </Select>
            <TextField
              required
              fullWidth
              id='mobileNumber'
              name='mobileNumber'
              className='w-full'
              autoComplete='tel'
              placeholder='Enter Mobile Number'
              value={formik.values.mobileNumber}
              onChange={(e) => {
                let value = e.target.value.trim();
                if (value.startsWith('+91')) {
                  value = value.replace('+91', '');
                }
                if (value.startsWith('0')) {
                  value = value.substring(1);
                }
                formik.setFieldValue('mobileNumber', value);
              }}
              onBlur={formik.handleBlur}
              error={formik.touched.mobileNumber && Boolean(formik.errors.mobileNumber)}
              helperText={formik.touched.mobileNumber && formik.errors.mobileNumber}
            />
          </div>
          <p className='text-xs text-[#d32f2f] pl-4'>{formik.errors.mobileNumber}</p>
        </div>

        {/* Terms and Conditions */}
        <div className='flex flex-col pt-6 h-20'>
          <FormControlLabel
            control={
              <Checkbox
                id='agreeTerms'
                name='agreeTerms'
                checked={formik.values.agreeTerms}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            }
            label={
              <span className='sm:text-base text-sm font-medium text-gray-500'>
                I agree with the{' '}
                <a href='/terms-&-conditions' className='text-[#1A54FF] hover:underline'>
                  terms and conditions
                </a>
                .
              </span>
            }
          />
          {formik.touched.agreeTerms && formik.errors.agreeTerms && (
            <p className='text-[#d32f2f] pl-4 text-xs'>{formik.errors.agreeTerms}</p>
          )}
        </div>

        <button
          type='submit'
          className='shin bg-custom-effect p-2 text-xl rounded-10 mt-10 text-white font-bold hover:scale-105 transition-custom'
          disabled={isLoading}
        >
          {isLoading ? 'Submitting...' : 'Next'}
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