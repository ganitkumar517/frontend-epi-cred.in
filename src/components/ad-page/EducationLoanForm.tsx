'use client';

import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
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
  Button,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import Slider from '@mui/material/Slider';
import toast from 'react-hot-toast';
import OTP from '@/constants/OtpInput'; // Assuming this is your OTP input component
import Image from 'next/image';
import LoadingGif from '../../../public/icons/loading.gif';
import { useCreateUnverifiedAdsFormMutation, useCreateAdsFormMutation } from '@/store/api/homeApi';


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
    .min(150000, 'Minimum 1L')
    .max(15000000, 'Maximum 1.5 Cr'),
  tests: Yup.object().shape({
    gre: Yup.boolean(),
    gmat: Yup.boolean(),
    ielts: Yup.boolean(),
    toefl: Yup.boolean(),
    pte: Yup.boolean(),
    duolingo: Yup.boolean(),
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
      pte: false,
      duolingo: false,
    },
  };

  useEffect(() => {
    const loanToken = localStorage.getItem('loanRestrictionToken');
    if (loanToken || typeof window !== undefined) {
      window.location.href = "/"
    }
  }, []);

  // State for OTP verification
  const [personalLoan, setPersonalLoan] = useState<boolean>(false);
  const [mobileVerified, setMobileVerified] = useState<boolean>(false);
  const [otpUniqueId, setOtpUniqueId] = useState('');
  const [otp, setOtp] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState<number>(60);
  const [otpTimerStart, setOtpTimerStart] = useState(false);
  const [unverifiedAdsForm] = useCreateUnverifiedAdsFormMutation();
  const [createAdsForm] = useCreateAdsFormMutation();

  // Timer for OTP resend
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otpTimerStart) {
      setOtpTimer(60);
      timer = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setOtpTimerStart(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [otpTimerStart]);

  const getMonthYearOptions = () => {
    const options = [];
    const currentDate = new Date();

    for (let i = 0; i < 13; i++) {
      const futureDate = new Date(currentDate);
      futureDate.setMonth(currentDate.getMonth() + i);

      const month = futureDate.toLocaleString("default", { month: "long" });
      const year = futureDate.getFullYear();

      options.push({
        value: `${month} ${year}`,
        label: `${month} ${year}`
      });
    }
    return options;
  };

  // Send OTP
  const sendOtp = (phoneNumber: string) => {
    const optionsSentOtp = {
      method: 'POST',
      headers: {
        clientId: 'QUY9MNQMOF4SFSU85ZGX84A170ZO17TQ',
        clientSecret: 'f5p05lr9gv32m000oyxsmke7j3024lkd',
        'Content-Type': 'application/json',
      },
      body: `{"phoneNumber":"+91${phoneNumber}","expiry":60,"otpLength":4,"channels":["SMS"],"metadata":{"key1":"Data1","key2":"Data2"}}`,
    };

    fetch('https://auth.otpless.app/auth/v1/initiate/otp', optionsSentOtp)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setOtpUniqueId(data.requestId);
        setOtpLoading(false);
        setOtpTimerStart(true);
        setMobileVerified(true);
        toast.success('OTP Sent!', {
          style: { marginTop: '80px' },
        });
      })
      .catch((err) => {
        console.error(err);
        setOtpLoading(false);
        toast.error('OTP Failed!', {
          style: { marginTop: '80px' },
        });
      });
  };

  // Resend OTP
  const resendOtp = (phoneNumber: string) => {
    setOtpLoading(true);
    setOtpTimerStart(true);
    sendOtp(phoneNumber);
  };

  // Handle form submission
  const handleSubmit = async (values: typeof initialValues, resetForm: any) => {
    setOtpLoading(true);

    const testTaken = [];
    if (values.tests.gre) testTaken.push('GRE');
    if (values.tests.gmat) testTaken.push('GMAT');
    if (values.tests.ielts) testTaken.push('IELTS');
    if (values.tests.toefl) testTaken.push('TOEFL');
    if (values.tests.pte) testTaken.push('PTE');
    if (values.tests.duolingo) testTaken.push('Duolingo');

    // Map form values to the payload structure
    const payload = {
      loanType: values.loanType,
      fullName: values.fullName,
      mobileNumber: `+91${values.mobileNumber}`,
      email: values.email,
      offerLetter: values.hasAdmissionLetter === 'yes' ? 'yes' : 'No',
      targetCountry: values.targetCountry,
      intake: values.courseYear,
      courseLevel: values.courseLevel,
      loanAmount: values.loanAmount.toString(),
      testTaken: testTaken,
      status: 'Pending',
      websiteUrl: window.location.href,
    };

    if (!mobileVerified) {
      // Map tests to an array
      try {
        // Call the unverifiedContactForm mutation
        await unverifiedAdsForm(payload);
        sendOtp(values.mobileNumber);
      } catch (error) {
        console.error(error);
        setOtpLoading(false);
        toast.error('Failed to submit the form.', {
          style: { marginTop: '80px' },
        });
      }
    } else {
      // Verify OTP
      const options = {
        method: 'POST',
        headers: {
          clientId: 'QUY9MNQMOF4SFSU85ZGX84A170ZO17TQ',
          clientSecret: 'f5p05lr9gv32m000oyxsmke7j3024lkd',
          'Content-Type': 'application/json',
        },
        body: `{"requestId":"${otpUniqueId}","otp":"${otp}"}`,
      };

      fetch('https://auth.otpless.app/auth/v1/verify/otp', options)
        .then(async (response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          setOtpLoading(false);
          toast.success('Form submitted successfully!', {
            style: { marginTop: '80px' },
          });
          // Reset form and state
          await createAdsForm(payload);
          resetForm();
          setMobileVerified(false);
          setOtp('');
          setOtpTimer(60);
          setOtpTimerStart(false);
          setOtpUniqueId('');
        })
        .catch((err) => {
          console.error(err);
          setOtpLoading(false);
          toast.error('OTP Verification Failed!', {
            style: { marginTop: '80px' },
          });
        });
    }
  };

  const formatLoanAmount = (value: number): string => {
    if (value >= 10000000) {
      return `${(value / 10000000).toFixed(1)} Cr`;
    }
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    })
      .format(value)
      .replace('₹', '');
  };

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
      return `${units[Math.floor(lakhs)]} Lakhs`;
    } else if (lakhs < 20) {
      return `${teens[Math.floor(lakhs) - 10]} Lakhs`;
    } else {
      const ten = Math.floor(lakhs / 10);
      const unit = Math.floor(lakhs % 10);
      return `${tens[ten]}${unit > 0 ? `-${units[unit].toLowerCase()}` : ''} Lakhs`;
    }
  };

  const personalloanuser = () => {
   
  }

  return (
    <div className="xl:w-[790px] lg:w-[550px] w-full p-6 bg-white rounded-lg shadow-lg relative">
      {otpLoading && (
        <div className="absolute inset-0 flex justify-center items-center bg-white bg-opacity-80 z-10">
          <Image src={LoadingGif} alt="loading-gif" />
        </div>
      )}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }: FormikHelpers<any>) =>
          handleSubmit(values, resetForm)
        }      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form>
            {!mobileVerified ? (
              <>
                {/* Basic Details Section */}
                <div className="mb-8">
                  <h2 className="lg:text-2xl md:text-xl text-sm font-bold text-[#3a3a3a] underline mb-2">
                    Basic Details
                  </h2>
                  <p className="lg:text-xl md:text-base text-sm font-semibold my-6">
                    Fill in the details below & we’ll find the best education loan for you
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-9">
                    {/* Loan Type */}
                    <FormControl fullWidth error={touched.loanType && !!errors.loanType}>
                      <label
                        htmlFor="loan-type"
                        className="block md:text-sm text-xs font-medium text-gray-700 mb-1"
                      >
                        Loan Type <span className="text-red-600">*</span>
                      </label>
                      <Field
                        as={Select}
                        name="loanType"
                        onChange={(e: any) => {
                          const selectedValue = e.target.value;
                          setFieldValue("loanType", selectedValue);
                          if (selectedValue === "personal" || selectedValue === "business") {
                            setPersonalLoan(true); 
                            localStorage.setItem('loanRestrictionToken', 'restricted');
                          }
                        }}
                        value={values.loanType}
                        displayEmpty
                        className="!rounded-xl"
                      >
                        <MenuItem value="" disabled>
                          Select Loan Type
                        </MenuItem>
                        <MenuItem value="abroad">Abroad Education Loan</MenuItem>
                        <MenuItem value="domestic">Domestic Education Loan</MenuItem>
                        <MenuItem value="personal">Personal Loan</MenuItem>
                        <MenuItem value="business" >Business Loan</MenuItem>
                      </Field>
                      <ErrorMessage
                        name="loanType"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </FormControl>


                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block md:text-sm text-xs font-medium text-gray-700 mb-1"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <Field
                        as={TextField}
                        placeholder="What do we call you?"
                        name="fullName"
                        fullWidth
                        error={touched.fullName && !!errors.fullName}
                        helperText={<ErrorMessage name="fullName" />}
                        className="!rounded-[12px]"
                        InputProps={{
                          sx: { borderRadius: '12px' },
                        }}
                      />
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="mobile-number"
                        className="block md:text-sm text-xs font-medium text-gray-700 mb-1"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <Field
                        as={TextField}
                        placeholder="Enter contact no."
                        name="mobileNumber"
                        fullWidth
                        type="tel"
                        error={touched.mobileNumber && !!errors.mobileNumber}
                        helperText={<ErrorMessage name="mobileNumber" />}
                        className="!rounded-[12px]"
                        InputProps={{
                          sx: { borderRadius: '12px' },
                        }}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block md:text-sm text-xs font-medium text-gray-700 mb-1"
                      >
                        Email <span className="text-red-600">*</span>
                      </label>
                      <Field
                        as={TextField}
                        placeholder="We promise no spam"
                        name="email"
                        fullWidth
                        type="email"
                        error={touched.email && !!errors.email}
                        helperText={<ErrorMessage name="email" />}
                        className="!rounded-[12px]"
                        InputProps={{
                          sx: { borderRadius: '12px' },
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Details Section */}
                <div className="mb-8">
                  <h2 className="lg:text-2xl md:text-xl text-sm font-bold text-[#3a3a3a] underline my-6">
                    Additional Details
                  </h2>
                  <p className="lg:text-xl md:text-base text-sm font-semibold my-6">
                    Tell us more about the education you want to finance
                  </p>

                  {/* Have you received an offer letter? */}
                  <div className="mb-6 flex flex-col md:flex-row items-start justify-between">
                    <FormLabel component="legend" className="text-gray-800 font-medium">
                      Have you received an offer letter from the university?{' '}
                      <span className="text-red-600">*</span>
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
                      <label
                        htmlFor="target-country"
                        className="block md:text-sm text-xs font-medium text-gray-700 mb-1"
                      >
                        Target Country <span className="text-red-600">*</span>
                      </label>
                      <Field
                        as={Select}
                        name="targetCountry"
                        onChange={(e: any) => setFieldValue('targetCountry', e.target.value)}
                        value={values.targetCountry}
                        displayEmpty
                        className="!rounded-xl"
                      >
                        <MenuItem value="" disabled>
                          Select Country
                        </MenuItem>

                        <MenuItem value="usa">USA</MenuItem>
                        <MenuItem value="canada">Canada</MenuItem>
                        <MenuItem value="uk">UK</MenuItem>
                        <MenuItem value="australia">Australia</MenuItem>
                        <MenuItem value="ireland">Ireland</MenuItem>
                        <MenuItem value="germany">Germany</MenuItem>
                        <MenuItem value="france">France</MenuItem>
                        <MenuItem value="new zealand">New zeaLand</MenuItem>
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
                      <label className="block md:text-sm text-xs font-medium text-gray-700 mb-1">
                        Tentative Course Year Intake <span className="text-red-600">*</span>
                      </label>
                      <Field
                        as={Select}
                        name="courseYear"
                        onChange={(e: any) => setFieldValue("courseYear", e.target.value)}
                        displayEmpty
                        value={values.courseYear}
                        className="!rounded-xl"
                      >
                        <MenuItem value="" disabled>
                          Select Year
                        </MenuItem>
                        {getMonthYearOptions().map((option) => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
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
                      Target Course Level <span className="text-red-600">*</span>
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
                      Required Loan Amount (INR) <span className="text-red-600">*</span>
                    </FormLabel>
                    <Field name="loanAmount">
                      {({ field, form }: any) => (
                        <Slider
                          {...field}
                          min={100000}
                          max={15000000}
                          step={100000}
                          value={field.value || 150000}
                          onChange={(event, newValue) => {
                            form.setFieldValue('loanAmount', newValue);
                          }}
                          valueLabelDisplay="auto"
                          valueLabelFormat={(value) => formatLoanAmount(value)}
                          sx={{
                            color: '#4975EE',
                            '& .MuiSlider-thumb': {
                              backgroundColor: '#DA00FF',
                            },
                            '& .MuiSlider-rail': {
                              backgroundColor: '#d3d3d3',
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
                    <div className='flex flex-wrap gap-2'>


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
                      <FormControlLabel
                        control={
                          <Field
                            as={Checkbox}
                            name="tests.pte"
                            checked={values.tests.pte}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                              setFieldValue('tests.pte', e.target.checked)
                            }
                          />
                        }
                        label="PTE"
                      />
                      <FormControlLabel
                        control={
                          <Field
                            as={Checkbox}
                            name="tests.duolongo"
                            checked={values.tests.duolingo}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                              setFieldValue('tests.duolingo', e.target.checked)
                            }
                          />
                        }
                        label="Duolingo"
                      />


                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="shin bg-custom-effect p-2 w-[160px] sm:w-full rounded-lg text-white font-bold hover:scale-105 transition-custom"
                  >
                    Submit
                  </button>
                </div>
              </>
            ) : (
              <div className="p-4 sm:p-6 w-full flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-xl md:text-3xl text-[#525252]">Verify your mobile number</p>
                  <div className="text-xs md:text-base">
                    Enter the OTP sent to{' '}
                    <span className="text-[#4479CE]">{values.mobileNumber}</span>
                  </div>
                </div>
                <div className="mx-auto">
                  <OTP separator={<span>-</span>} value={otp} onChange={setOtp} length={4} />
                </div>
                <button
                  type="submit"
                  disabled={otp.length !== 4}
                  className={`font-bold text-white py-2 w-full rounded-lg ${otp.length !== 4 ? 'bg-slate-400' : 'bg-custom-effect'
                    }`}
                >
                  Verify Mobile No.
                </button>
                <div className="text-center text-xs md:text-base">
                  {otpTimer > 0 ? (
                    `Resend OTP in (${otpTimer} sec)`
                  ) : (
                    <button
                      className="underline text-blue-600"
                      type="button"
                      onClick={() => resendOtp(values.mobileNumber)}
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </div>
            )}
          </Form>
        )}
      </Formik>
      <Dialog
        open={personalLoan}
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description" className='lg:text-xl text-base flex flex-col gap-6'>
            <div className='h-16 bg-[#001e4b] -mx-6 -mt-6 text-white flex justify-center items-center'>Message ℹ️</div>
            <p>We’re sorry, but we don’t offer <span className='font-bold'>Business Loan/Personal Loan</span>. However, if you need an <span className='font-bold underline cursor-pointer' onClick={() => window.location.href = "/about-us"}>Education Loan</span>, EpiCred is here to make the process easy</p>
          </DialogContentText>
        </DialogContent>
        <DialogActions className='flex justify-center'>
          <button className='bg-[#001e4b] text-white hover:bg-slate-600 py-2 px-8 rounded-lg transition-all mb-4' onClick={() => window.location.href = "/"}>Close</button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default EducationLoanForm;