'use client'

import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  FormLabel,
} from '@mui/material';
import Slider from '@mui/material/Slider';

// Yup Validation Schema
const validationSchema = Yup.object({
  loanType: Yup.string().required('Loan Type is required'),
  fullName: Yup.string().required('Full Name is required'),
  mobileNumber: Yup.string()
    .matches(/^[0-9]{10}$/, 'Mobile Number must be exactly 10 digits')
    .required('Mobile Number is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  hasAdmissionLetter: Yup.string().required('Please select an option'),
  targetCountry: Yup.string().required('Target Country is required'),
  courseYear: Yup.string().required('Tentative Course Year is required'),
  courseLevel: Yup.string().required('Target Course Level is required'),
  loanAmount: Yup.number()
    .required('Required Loan Amount is required')
    .min(150000, 'Minimum 1L ')
    .test(
      'min-for-others',
      'MAximum 1.5 Cr ',
      function (value) {
        const { courseLevel } = this.parent;
        if (courseLevel && courseLevel !== 'ug' && value < 500000) {
          return false;
        }
        return true;
      }
    ),
  tests: Yup.object().shape({
    gre: Yup.boolean(),
    gmat: Yup.boolean(),
    ielts: Yup.boolean(),
    toefl: Yup.boolean(),
  }),
});

const EducationLoanForm: React.FC = () => {
  // Initial form values
  const initialValues = {
    loanType: '',
    fullName: '',
    mobileNumber: '',
    email: '',
    hasAdmissionLetter: '',
    targetCountry: '',
    courseYear: '',
    courseLevel: '',
    loanAmount: '',
    tests: {
      gre: false,
      gmat: false,
      ielts: false,
      toefl: false,
    },
  };

  // Handle form submission
  const handleSubmit = (values: typeof initialValues) => {

  };

  const formatLoanAmount = (value: number): string => {
    if (value >= 10000000) {
      // For amounts >= 1 Cr, show as 1.1 Cr, 1.2 Cr, etc.
      return `${(value / 10000000).toFixed(1)} Cr`;
    }
    // For amounts < 1 Cr, show in lakhs (e.g., 1,00,000)
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    })
      .format(value)
      .replace('₹', '');
  };

  // Helper function to convert number to words (e.g., 100000 to "One Lakh")
  const numberToWords = (value: number): string => {
    if (value >= 10000000) {
      return `${(value / 10000000).toFixed(1)} Crore`;
    }
    const lakhs = value / 100000;
    const units = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const teens = [
      'Ten',
      'Eleven',
      'Twelve',
      'Thirteen',
      'Fourteen',
      'Fifteen',
      'Sixteen',
      'Seventeen',
      'Eighteen',
      'Nineteen',
    ];

    if (lakhs < 10) {
      return `${units[Math.floor(lakhs)]} Lakh`;
    } else if (lakhs < 20) {
      return `${teens[Math.floor(lakhs) - 10]} Lakh`;
    } else {
      const ten = Math.floor(lakhs / 10);
      const unit = Math.floor(lakhs % 10);
      return `${tens[ten]}${unit > 0 ? `-${units[unit].toLowerCase()}` : ''} Lakh`;
    }
  };

  return (
    <div className="xl:w-[790px] lg:w-[550px] w-full p-6 bg-white rounded-lg shadow-lg">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form>
            {/* Basic Details Section */}
            <div className="mb-8">
              <h2 className="lg:text-2xl md:text-xl text-sm font-bold text-[#3a3a3a] underline mb-2">Basic Details</h2>
              <p className="lg:text-xl md:text-base text-sm  font-semibold my-6">
                Fill in the details below & we’ll find the best education loan for you
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-9">
                {/* Loan Type */}
                <FormControl fullWidth error={touched.loanType && !!errors.loanType}>
                <label htmlFor="email" className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
    Loan Type <span className='text-red-600'>*</span>
  </label>
                  <Field
                    as={Select}
                    labelId="loan-type-label"
                    name="loanType"
                   placefolder="Select Loan Type"
                    onChange={(e: any) => setFieldValue('loanType', e.target.value)}
                    value={values.loanType}
                    className='!rounded-xl'
                  >
                    <MenuItem value="">Select Loan Type</MenuItem>
                    <MenuItem value="secured">Secured Loan</MenuItem>
                    <MenuItem value="unsecured">Unsecured Loan</MenuItem>
                    <MenuItem value="no-coapplicant">Without Co-applicant & Without Collateral</MenuItem>
                  </Field>
                  <ErrorMessage
                    name="loanType"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </FormControl>

                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
                    Full Name <span className='text-red-600'>*</span>
                  </label>
                  <Field
                    as={TextField}
                    placefolder="What do we Call you?"
                    name="fullName"
                    fullWidth
                    error={touched.fullName && !!errors.fullName}
                    helperText={<ErrorMessage name="fullName" />}
                    className="!rounded-[12px]" // Tailwind for 12px border radius
                    InputProps={{
                      sx: { borderRadius: "12px" }, // MUI inline style for rounded input
                    }}
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="mobile-number" className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
                    Mobile Number 
                  </label>
                  <Field
                    as={TextField}
                    placefolder="Mobile Number *"
                    name="mobileNumber"
                    fullWidth
                    type="tel"
                    error={touched.mobileNumber && !!errors.mobileNumber}
                    helperText={<ErrorMessage name="mobileNumber" />}
                    className="!rounded-[12px]" // Tailwind for 12px border radius
                    InputProps={{
                      sx: { borderRadius: "12px" }, // MUI inline style for rounded input
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
                    Email <span className='text-red-600'>*</span>
                  </label>
                  <Field
                    as={TextField}
                    placefolder="type your email"
                    name="email"
                    fullWidth
                    type="email"
                    error={touched.email && !!errors.email}
                    helperText={<ErrorMessage name="email" />}
                    className="!rounded-[12px]" // Tailwind for 12px border radius
                    InputProps={{
                      sx: { borderRadius: "12px" }, // MUI inline style for rounded input
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Additional Details Section */}
            <div className="mb-8">
              <h2 className="lg:text-2xl md:text-xl text-sm font-bold text-[#3a3a3a] underline my-6">Additional Details</h2>
              <p className="lg:text-xl md:text-base text-sm font-semibold my-6">
                Tell us more about the education you want to finance
              </p>

              {/* Have you received an offer letter? */}
              <div className="mb-6 flex flex-col md:flex-row items-start justify-between">
                <FormLabel component="legend" className="text-gray-800 font-medium">
                  Have you received an offer letter from the university? <span className='text-red-600'>*</span>
                </FormLabel>
                <RadioGroup
                  row
                  name="hasAdmissionLetter"
                  value={values.hasAdmissionLetter}
                  onChange={(e) => setFieldValue('hasAdmissionLetter', e.target.value)}
                >
                  <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                  <FormControlLabel value="no" control={<Radio />} label="No" />
                </RadioGroup>
                <ErrorMessage
                  name="hasAdmissionLetter"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Target Country */}
                <FormControl fullWidth error={touched.targetCountry && !!errors.targetCountry}>
                <label htmlFor="target-country" className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
                Target Country <span className='text-red-600'>*</span>
  </label>
                 
                  <Field
                    as={Select}
                    labelId="target-country-label"
                    name="targetCountry"
                    placeholder="Target Country *"
                    onChange={(e: any) => setFieldValue('targetCountry', e.target.value)}
                    value={values.targetCountry}
                    className='!rounded-xl'
                  >
                    <MenuItem value="">Select Country</MenuItem>
                    <MenuItem value="usa">USA</MenuItem>
                    <MenuItem value="canada">Canada</MenuItem>
                    <MenuItem value="uk">UK</MenuItem>
                    <MenuItem value="australia">Australia</MenuItem>
                    <MenuItem value="ireland">Ireland</MenuItem>
                    <MenuItem value="germany">Germany</MenuItem>
                    <MenuItem value="france">France</MenuItem>
                    <MenuItem value="japan">Japan</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Field>
                  <ErrorMessage
                    name="targetCountry"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </FormControl>

                {/* Tentative Course Year */}
                <FormControl fullWidth error={touched.courseYear && !!errors.courseYear}>
                <label htmlFor="tentative-course" className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
                Tentative Course Year <span className='text-red-600'>*</span>
  </label>
                 
                  <Field
                    as={Select}
                    labelId="course-year-label"
                    name="courseYear"
                    label="Tentative Course Year *"
                    onChange={(e: any) => setFieldValue('courseYear', e.target.value)}
                    value={values.courseYear}
                    className='!rounded-xl'
                  >
                    <MenuItem value="">Select Year</MenuItem>
                    <MenuItem value="2023">2023</MenuItem>
                    <MenuItem value="2024">2024</MenuItem>
                    <MenuItem value="2025">2025</MenuItem>
                    <MenuItem value="2026">2026</MenuItem>
                  </Field>
                  <ErrorMessage
                    name="courseYear"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </FormControl>
              </div>

              {/* Target Course Level */}
              <div className="mt-6">
                <FormLabel component="legend" className="text-gray-800 font-medium md:text-sm text-xs">
                  Target Course Level <span className='text-red-600'>*</span>
                </FormLabel>
                <RadioGroup
                  row
                  name="courseLevel"
                  value={values.courseLevel}
                  onChange={(e) => setFieldValue('courseLevel', e.target.value)}
                >
                  <FormControlLabel value="ug" control={<Radio />} label="UG" />
                  <FormControlLabel value="pg" control={<Radio />} label="PG" />
                  <FormControlLabel value="doctorate" control={<Radio />} label="Doctorate" />
                  <FormControlLabel value="ug-diploma" control={<Radio />} label="UG Diploma" />
                  <FormControlLabel value="pg-diploma" control={<Radio />} label="PG Diploma" />
                  <FormControlLabel value="certificate" control={<Radio />} label="Certificate & Others" />
                </RadioGroup>
                <ErrorMessage
                  name="courseLevel"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Required Loan Amount */}
              <div className="mt-6">
                <FormLabel component="legend" className="text-gray-800 font-medium md:text-sm text-xs">
                  Required Loan Amount (INR) <span className='text-red-600'>*</span>
                </FormLabel>
                <Field name="loanAmount">
                  {({ field, form }: any) => (
                    <Slider
                      {...field}
                      min={100000} // Minimum 1.5L
                      max={15000000} // Maximum 1.5 Cr
                      step={100000} // Step by 1 Lakh
                      value={field.value || 150000}
                      onChange={(event, newValue) => {
                        form.setFieldValue('loanAmount', newValue);
                      }}
                      valueLabelDisplay="auto"
                      valueLabelFormat={(value) => formatLoanAmount(value)}
                      sx={{
                        color: '#4975EE', // Track color
                        '& .MuiSlider-thumb': {
                          backgroundColor: '#DA00FF', // Thumb (button) color
                        },
                        '& .MuiSlider-rail': {
                          backgroundColor: '#d3d3d3', // Rail (background) color
                        },
                      }}
                    />
                  )}
                </Field>
                <div className="text-gray-800 md:text-sm text-xs mt-2">
                  {values.loanAmount ? (
                    <>
                      <span className="font-medium">{formatLoanAmount(values.loanAmount)}</span> (
                      {numberToWords(values.loanAmount)})
                    </>
                  ) : (
                    'Select an amount'
                  )}
                </div>
                <ErrorMessage
                  name="loanAmount"
                  component="div"
                  className="text-red-500 md:text-sm text-xs mt-1"
                />
                {(!touched.loanAmount || !errors.loanAmount) && (
                  <div className="text-gray-500 text-sm mt-1">
                    Minimum 1L and Maximum 1.5 Cr
                  </div>
                )}
              </div>

              {/* Tests Taken */}
              <div className="mt-6">
                <FormLabel component="legend" className="text-gray-800 font-medium md:text-sm text-xs">
                  Please mention the test(s) you have taken
                </FormLabel>
                <div className="flex flex-col gap-2">
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="tests.gre"
                        checked={values.tests.gre}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue('tests.gre', e.target.checked)
                        }
                      />
                    }
                    label="GRE"
                  />
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="tests.gmat"
                        checked={values.tests.gmat}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue('tests.gmat', e.target.checked)
                        }
                      />
                    }
                    label="GMAT"
                  />
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="tests.ielts"
                        checked={values.tests.ielts}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue('tests.ielts', e.target.checked)
                        }
                      />
                    }
                    label="IELTS"
                  />
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="tests.toefl"
                        checked={values.tests.toefl}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFieldValue('tests.toefl', e.target.checked)
                        }
                      />
                    }
                    label="TOEFL"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type='submit'
                className="shin bg-custom-effect p-2 w-[160px] sm:w-full rounded-lg text-white font-bold hover:scale-105 transition-custom"
              >
                Submit
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EducationLoanForm;