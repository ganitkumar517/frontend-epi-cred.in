import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useBankContactCreateFormMutation, useBankContactUnVerifyCreateFormMutation } from "@/store/api/homeApi";
import toast from "react-hot-toast";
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
} from '@mui/material';
import Slider from '@mui/material/Slider';
import Image from 'next/image';
import { Dialog } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation';
import OTP from '@/constants/OtpInput';
import LoadingGif from '../../../public/icons/loading.gif';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import DoneIcon from '@mui/icons-material/Done';

type ClaimFormDialogProps = {
  isShow: boolean;
  onClose: (formSubmitted: boolean) => void;
  prize: string | undefined;
  leadBySource: string;
  onClickName: string;
  selectedBank: { name: string; image: string } | null;
};

const currencies = [
  { code: "IN", countryCode: "+91" },
  { code: "US", countryCode: "+1" },
  { code: "GB", countryCode: "+44" },
];

// Define a mapping of bank names to colors
const bankColors: { [key: string]: string } = {
  idfc: '#910000',
  Sbi: '#003087',
  Auxilo: '#F5A623',
  Union: '#D32F2F',
  Avanse: '#6dd1d1',
  Icici: '#a50100',
  Axis: '#ac1b5c',
  'Bank of Baroda': '#f25929',
  Credila: '#174786',
  Tata: '#1976D2',
  Incred: '#FF9800',
  Punjab: '#9f1a45',
  Propelld: '#003c92',
  'Leap finance': '#443ffe',
  Prodigy: '#0288D1',
};

// Define a mapping of bank names to custom SVGs
const customSvgMapping: { [key: string]: string } = {
  idfc: '/icons/idfc.svg',
  Sbi: '/icons/sbi.svg',
  Auxilo: '/icons/auxilo.svg',
  Union: '/icons/union.svg',
  Avanse: '/icons/avanse.svg',
  Icici: '/icons/icici.svg',
  Axis: '/icons/axis.svg',
  'Bank of Baroda': '/icons/baroda.svg',
  Credila: '/icons/credila.svg',
  Tata: '/icons/tata.svg',
  Incred: '/icons/incred.svg',
  Punjab: '/icons/punjab.svg',
  Propelld: '/icons/propelld.svg',
  'Leap finance': '/icons/leap-finance.svg',
  Prodigy: '/icons/prodigy.svg',
};

const validationSchemaPersonal = Yup.object({
  name: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  phoneNumber: Yup.string()
    .transform((value) => {
      if (!value) return value;
      return value.replace(/^\+91|^0/, '');
    })
    .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
    .required('Mobile number is required'),
  loanAmount: Yup.number()
    .required('Required Loan Amount is required')
    .min(150000, 'Minimum 1L')
    .max(15000000, 'Maximum 1.5 Cr'),
  loanType: Yup.string().required('Please select a loan type'),
});

const ClaimFormAdsDialog = ({
  isShow,
  onClose,
  leadBySource,
  onClickName,
  selectedBank,
}: ClaimFormDialogProps) => {
  const [open, setOpen] = useState(false);
  const [contactForm, { isLoading }] = useBankContactCreateFormMutation();
  const router = useRouter();
  const [mobileVerified, setMobileVerified] = useState<boolean>(false);
  const [otpUniqueId, setOtpUniqueId] = useState('');
  const [otp, setOtp] = React.useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState<number>(60);
  const [otpTimerStart, setOtpTimerStart] = useState(false);
  const [unverifiedContactForm] = useBankContactUnVerifyCreateFormMutation();

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);

    if (open) {
      searchParams.set("contact", "true");
    } else {
      searchParams.delete("contact");
    }
    const path = window.location.pathname.endsWith("/") && window.location.pathname !== "/"
      ? window.location.pathname.slice(0, -1)
      : window.location.pathname;

    const newUrl = path + (searchParams.toString() ? `?${searchParams.toString()}` : "");

    router.replace(newUrl, { scroll: false });
  }, [open]);

  useEffect(() => {
    setOpen(isShow || false);
  }, [isShow]);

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

  const handleClose = (formSubmitted: boolean = false) => {
    setMobileVerified(false);
    setOtp('');
    setOtpTimer(60);
    setOtpTimerStart(false);
    setOtpUniqueId('');
    setOpen(false);
    onClose(formSubmitted);
  };

  const formikPersonal = useFormik({
    initialValues: {
      name: "",
      email: "",
      phoneNumber: "",
      loanType: "",
      loanAmount: 150000,
      onClickName: '',
    },
    validationSchema: validationSchemaPersonal,
    onSubmit: async (values, { resetForm }) => {
      setOtpLoading(true);
      if (!mobileVerified) {
        await unverifiedContactForm({
          name: values.name,
          number: `${values.phoneNumber}`,
          email: values.email,
          loanAmount: values.loanAmount.toString(),
          loanType: values.loanType,
          websiteUrl: leadBySource,

          onClickName,
        });

        sendOtp(values.phoneNumber);
      } else {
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
            console.log(response);
            setOtpLoading(false);
            try {
              await contactForm({
                name: values.name,
                number: `${values.phoneNumber}`,
                email: values.email,
                loanAmount: values.loanAmount.toString(),
                loanType: values.loanType,
                websiteUrl: leadBySource,
                onClickName,
              }).unwrap();
              localStorage.setItem("leadForm", JSON.stringify({
                name: values.name,
                number: `${values.phoneNumber}`,
                email: values.email,
                loanAmount: values.loanAmount.toString(),
                loanType: values.loanType,
                websiteUrl: leadBySource,
                onClickName,
              }));
              toast.success("Submit successfully!", {
                style: { marginTop: "80px" },
              });
              handleClose(true);
              resetForm();
              window.open('/success', '_blank');
            } catch (error: any) {
              if (error?.status === 409) {
                localStorage.setItem("leadForm", JSON.stringify({
                  name: values.name,
                  number: `${values.phoneNumber}`,
                  email: values.email,
                  loanAmount: values.loanAmount.toString(),
                  loanType: values.loanType,
                  websiteUrl: leadBySource,
                  onClickName,
                }));
                router.push("/success");
              } else {
                toast.error("Failed to submit the form.", {
                  style: { marginTop: "80px" },
                });
              }
            }
          })
          .catch(err => {
            console.error(err);
            setOtpLoading(false);
            toast.error('OTP Verify Failed!', {
              style: { marginTop: "80px" },
            });
          });
      }
    },
  });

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
      return `${units[Math.floor(lakhs)]} Lakh`;
    } else if (lakhs < 20) {
      return `${teens[Math.floor(lakhs) - 10]} Lakh`;
    } else {
      const ten = Math.floor(lakhs / 10);
      const unit = Math.floor(lakhs % 10);
      return `${tens[ten]}${unit > 0 ? `-${units[unit].toLowerCase()}` : ''} Lakh`;
    }
  };

  const popularCountries = [
    { code: "US", name: "United States" },
    { code: "CA", name: "Canada" },
    { code: "GB", name: "United Kingdom" },
    { code: "AU", name: "Australia" },
    { code: "DE", name: "Germany" },
    { code: "FR", name: "France" },
    { code: "JP", name: "Japan" },
    { code: "IRE", name: "Ireland" },
    { code: "OTH", name: "Others" },
  ];

  const sendOtp = (phoneNumber: any) => {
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
        console.log(data);
        setOtpUniqueId(data.requestId);
        setOtpLoading(false);
        setOtpTimerStart(true);
        setMobileVerified(true);
        toast.success('OTP Sent!', {
          style: { marginTop: "80px" },
        });
      })
      .catch(err => {
        console.error(err);
        setOtpLoading(false);
        toast.error('OTP Failed!', {
          style: { marginTop: "80px" },
        });
      });
  };

  const resendOtp = (phoneNumber: any) => {
    setOtpLoading(true);
    setOtpTimerStart(true);
    sendOtp(phoneNumber);
  };

  const whatsappMessage = `https://wa.me/918968839609?text=Hello%20Epicred%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;

  const listItems: any[] = ["Compare 15+ Lenders", "Lowest Interest Rates", "Hassle Free Process", "Free of Cost Services"];

  // Get the submit button color based on the selected bank
  const submitButtonColor = selectedBank && bankColors[selectedBank.name] ? bankColors[selectedBank.name] : '#4479CE';

  return (
    <Dialog open={open} onClose={() => handleClose(false)} fullWidth maxWidth={!mobileVerified ? "lg" : "xs"} className="mt-10">
      {otpLoading ? (
        <div className='mt-10 fixed right-0 top-0 left-0 bottom-0 flex justify-center items-center'>
          <Image src={LoadingGif} alt='loading-gif' className='' />
        </div>
      ) : (
        <form onSubmit={formikPersonal.handleSubmit}>
          {!mobileVerified ? (
            <div className="flex flex-col sm:flex-row items-start justify-between md:px-3 p-0 md:py-4 lg:py-4">
              <div className='absolute md:right-2 lg:right-4 right-1 top-1 md:top-2' onClick={() => handleClose(false)}>
               
              </div>
              <div className='lg:px-6 lg:pl-12 md:flex flex-col lg:gap-16 gap-12 pt-4  hidden  text-start'>
                <div className='p-3 w-[200px] rounded-lg flex flex-col justify-center items-center shadow-[0px_4px_32px_0px_#4479CE4D]'>
                  {/* Use the custom SVG based on the selected bank */}
                  <Image
                    src={
                      selectedBank && customSvgMapping[selectedBank.name]
                        ? customSvgMapping[selectedBank.name]
                        : '/icons/logo.svg' // Fallback SVG
                    }
                    alt={selectedBank ? `${selectedBank.name}-logo` : 'logo'}
                    width={160}
                    height={64}
                  />
                </div>

                <div className='text-lg sm:text-3xl font-semibold '>
                  Why <span className='text-gradient'>EpiCred?</span>
                </div>
                <ul className="flex flex-col gap-2 lg:text-xl text-sm">
                  {listItems.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 font-bold">
                      <DoneIcon className='text-green-600' />
                      {item}
                    </li>
                  ))}
                </ul>
                <img
                  src="/icons/opacity.svg"
                  alt="Background"
                  className="absolute lg:w-[300px] lg:h-[300px] w-[150px] h-[150px] top-1/2 xl:left-[45%] left-[34%] -translate-x-1/2 -translate-y-1/2  object-contain z-10"
                />
                <div>
                  <p className='text-xs lg:text-sm text-justify  '>
                    Need Quick Loan Assistance? <br className='lg:hidden' /> Chat With Our Experts on
                  </p>
                  <div className='flex flex-col lg:flex-row gap-2 justify-between py-2'>
                    <div className='flex gap-1 cursor-pointer' onClick={() => (window.location.href = "tel:+918968839609")}>
                      <LocalPhoneIcon className='text-blue-400' />
                      <p className='lg:text-xl text-sm font-bold'>8130478386</p>
                    </div>
                    <div className='flex gap-1  cursor-pointer' onClick={() => {
                      window.open(whatsappMessage, '_blank');
                    }}>
                      <WhatsAppIcon className='text-green-500' />
                      <p className='lg:text-xl text-sm font-bold'>8968839609</p>
                    </div>
                  </div>

                </div>
              </div>
              <div className="p-6 z-20 px-4 md:rounded-lg w-full md:w-[350px] lg:w-[450px] lg:scale-95 shadow-[0px_4px_32px_0px_#4479CE4D]">
                <div className="text-2xl font-bold mb-2 text-center">Start Your Journey Now</div>
                <p className='text-xs text-[rgba(0,0,0,0.60)] text-center '>Help us with few details</p>

                <div className="my-5 ">
                  <TextField
                    label='Full Name'
                    placeholder='What do we call you?'
                    id="name"
                    name="name"
                    type="text"
                    variant="outlined"
                    fullWidth
                    InputProps={{
                      sx: {
                        height: '48px',
                        alignItems: 'center', // vertically center placeholder
                      },
                    }}
                    InputLabelProps={{
                      shrink: true, // forces label to float (so it's not overlapping)
                      sx: {
                        fontSize: '0.875rem', // matches text-sm
                      },
                    }}
                    value={formikPersonal.values.name}
                    onChange={formikPersonal.handleChange}
                    error={formikPersonal.touched.name && Boolean(formikPersonal.errors.name)}
                    helperText={formikPersonal.touched.name && formikPersonal.errors.name}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '8px', // Matches rounded-lg (adjust if your rounded-lg is different)
                        '& fieldset': {
                          borderColor: '#d1d5db', // Matches border-gray-300
                        },
                        '&:hover fieldset': {
                          borderColor: '#d1d5db', // Keep border color on hover
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#d1d5db', // Keep border color on focus (or change to a focus color if desired)
                        },
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: '0.875rem', // Matches text-sm (14px)
                        color: '#ef4444', // Matches text-red-500
                      },
                    }}
                  />
                </div>
                <div className="my-5 flex flex-col gap-2">
                  <div>

                    <TextField
                      label="Phone Number"
                      placeholder="Enter your phone number"
                      id="phoneNumber"
                      name="phoneNumber"
                      type="text"
                      InputProps={{
                        sx: {
                          height: '48px',
                          alignItems: 'center', // vertically center placeholder
                        },
                      }}
                      InputLabelProps={{
                        shrink: true, // forces label to float (so it's not overlapping)
                        sx: {
                          fontSize: '0.875rem', // matches text-sm
                        },
                      }}
                      fullWidth
                      disabled={mobileVerified}
                      value={formikPersonal.values.phoneNumber}
                      onChange={(e) => {
                        const value = e.target.value.replace(/^\+91|^0/, '');
                        formikPersonal.setFieldValue("phoneNumber", value);
                      }}
                      error={formikPersonal.touched.phoneNumber && Boolean(formikPersonal.errors.phoneNumber)}
                      helperText={formikPersonal.touched.phoneNumber && formikPersonal.errors.phoneNumber}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '8px', // Same as rounded-lg
                          '& fieldset': {
                            borderColor: '#d1d5db', // Tailwind's border-gray-300
                          },
                          '&:hover fieldset': {
                            borderColor: '#d1d5db',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#d1d5db',
                          },
                        },
                        '& .MuiFormHelperText-root': {
                          fontSize: '0.875rem', // text-sm
                          color: '#ef4444', // text-red-500
                        },
                      }}
                    />
                  </div>
                </div>
                <div className="my-5">

                  <TextField
                    label="Email"
                    placeholder="Enter your email"
                    id="email"
                    name="email"
                    type="email"
                    fullWidth
                    InputProps={{
                      sx: {
                        height: '48px',
                        alignItems: 'center', // vertically center placeholder
                      },
                    }}
                    InputLabelProps={{
                      shrink: true, // forces label to float (so it's not overlapping)
                      sx: {
                         // adjust this for perfect alignment (can tweak)
                        fontSize: '0.875rem', // matches text-sm
                      },
                    }}
                    value={formikPersonal.values.email}
                    onChange={formikPersonal.handleChange}
                    error={formikPersonal.touched.email && Boolean(formikPersonal.errors.email)}
                    helperText={formikPersonal.touched.email && formikPersonal.errors.email}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '8px', // Same as Tailwind's rounded-lg
                        '& fieldset': {
                          borderColor: '#d1d5db', // Tailwind's border-gray-300
                        },
                        '&:hover fieldset': {
                          borderColor: '#d1d5db',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#d1d5db',
                        },
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: '0.875rem', // Tailwind's text-sm
                        color: '#ef4444',     // Tailwind's text-red-500
                      },
                    }}
                  />
                </div>
                <div className="mt-6 px-2">
                  <FormLabel component="legend" className="text-gray-800 font-medium md:text-sm text-xs">
                    Required Loan Amount (INR) <span className="text-red-600">*</span>
                  </FormLabel>
                  <Slider
                    name="loanAmount"
                    min={100000}
                    max={15000000}
                    step={100000}
                    value={formikPersonal.values.loanAmount}
                    onChange={(event, newValue) => {
                      formikPersonal.setFieldValue('loanAmount', newValue);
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
                  <div className="text-gray-800 md:text-sm text-xs mt-2">
                    {formikPersonal.values.loanAmount ? (
                      <>
                        <span className="font-medium">{formatLoanAmount(formikPersonal.values.loanAmount)}</span> (
                        {numberToWords(formikPersonal.values.loanAmount)})
                      </>
                    ) : (
                      'Select an amount'
                    )}
                  </div>
                  {formikPersonal.touched.loanAmount && formikPersonal.errors.loanAmount && (
                    <p className="text-red-500 md:text-sm text-xs mt-1">{formikPersonal.errors.loanAmount}</p>
                  )}
                  {(!formikPersonal.touched.loanAmount || !formikPersonal.errors.loanAmount) && (
                    <div className="text-gray-500 text-sm mt-1">
                      Minimum 1L and Maximum 1.5 Cr
                    </div>
                  )}
                </div>
                {/* Loan Type Radio Buttons */}
                <div className="mt-2">
                  <FormLabel component="legend" className="text-gray-800 font-medium text-xs md:text-sm">
                    Select Your Loan Type <span className="text-red-600">*</span>
                  </FormLabel>
                  <RadioGroup
                    row
                    name="loanType"
                    value={formikPersonal.values.loanType}
                    onChange={formikPersonal.handleChange}
                    className="flex flex-row items-center gap-2"
                  >
                    <FormControlLabel
                      value="abroad"
                      control={<Radio size="small" />}
                      label={<span className="text-[12px]">Abroad Education Loan</span>}
                      className="text-xs"
                    />
                    <FormControlLabel
                      value="domestic"
                      control={<Radio size="small" />}
                      label={<span className="text-[12px]">Domestic Education Loan</span>}
                      className="text-xs"
                    />
                  </RadioGroup>
                  {formikPersonal.touched.loanType && formikPersonal.errors.loanType && (
                    <p className="text-red-500 md:text-sm text-xs mt-1">{formikPersonal.errors.loanType}</p>
                  )}
                </div>
                <div className="w-full pt-2">
                  <button
                    type="submit"
                    className={`font-bold text-white py-2 w-full rounded-lg`}
                    style={{ backgroundColor: submitButtonColor }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className='p-4 sm:p-6 w-full flex flex-col gap-6'>
              <div className='absolute right-2 top-2 border rounded-lg' onClick={() => handleClose(false)}>
                <CloseIcon className='text-black cursor-pointer hover:scale-125' />
              </div>
              <div className='flex flex-col gap-2'>
                <p className='text-xl md:text-3xl text-[#525252]'>Verify your mobile number</p>
                <div className='text-xs md:text-base'>
                  Enter the OTP sent to <span className='text-[#4479CE]'>{formikPersonal.values.phoneNumber}</span>
                </div>
              </div>
              <div className='mx-auto'>
                <OTP separator={<span>-</span>} value={otp} onChange={setOtp} length={4} />
              </div>
              <button
                type="submit"
                disabled={otp.length !== 4}
                className={`font-bold text-white py-2 w-full rounded-lg ${otp.length !== 4 ? 'bg-slate-400' : ''}`}
                style={{ backgroundColor: otp.length !== 4 ? undefined : submitButtonColor }}
              >
                Verify Details
              </button>
              <div className='text-center text-xs md:text-base'>
                {otpTimer > 0 ? `Resend OTP in (${otpTimer} sec)` : (
                  <button className='underline text-blue-600' type='button' onClick={() => resendOtp(formikPersonal.values.phoneNumber)}>
                    Resend OTP
                  </button>
                )}
              </div>
            </div>
          )}
        </form>
      )}
    </Dialog>
  );
};

export default ClaimFormAdsDialog;