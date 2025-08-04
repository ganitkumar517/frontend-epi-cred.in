import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useBankContactCreateFormMutation, useBankContactUnVerifyCreateFormMutation } from "@/store/api/homeApi";
import toast from "react-hot-toast";
import Image from 'next/image';
import { Box, createTheme, Dialog, FormControl, InputAdornment, MenuItem, Select, Slider, TextField, ThemeProvider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation';
import OTP from '@/constants/OtpInput';
import LoadingGif from '../../../../../public/icons/loading.gif';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CounsellingImage from '../../../../../public/banks/prodigy.webp'
// import UserIcon from '../../../../../public/icons/profile_icons.webp'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CallTwoToneIcon from '@mui/icons-material/CallTwoTone';
import ServiceIcon from '../../../../../public/icons/advisor_icon.webp';
import AdmissionIcon from '../../../../../public/icons/admision.webp';
import LoanIcon from '../../../../../public/icons/loan.webp';
import PaymentsIcon from '@/../public/icons/cash.webp';
type ClaimFormDialogProps = {

    onClickName: string;
};

const currencies = [
    { code: "IN", countryCode: "+91" },
    { code: "US", countryCode: "+1" },
    { code: "GB", countryCode: "+44" },
];

const theme = createTheme({
    components: {
        MuiOutlinedInput: {
            styleOverrides: {},
        },
    },
});

// Add admissionStatus and loanType to validation schema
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
    country: Yup.string().required("Required"),
    countryCode: Yup.string().required("Required"),
    amount: Yup.number()
        .min(0, "Amount must be at least 0")
        .max(20000000, "Amount must be at most 20000000")
        .required("Amount is required"),
    admissionStatus: Yup.string().required("Required"),
    loanType: Yup.string().required("Required"),
});

const marks = [
    { value: 1000000, label: '10L' },
    { value: 5000000, label: '' },
    { value: 10000000, label: '' },
    { value: 15000000, label: '1.5Cr' },
];

const ProdigyLenderForm = ({
    onClickName,
}: ClaimFormDialogProps) => {
    const [open, setOpen] = useState(false);
    const [contactForm, { isLoading }] = useBankContactCreateFormMutation();
    const router = useRouter();
    const [mobileVerified, setMobileVerified] = useState<boolean>(false);
    const [otpUniqueId, setOtpUniqueId] = useState('');
    const [otp, setOtp] = React.useState('');
    const [otpLoading, setOtpLoading] = useState(false)
    const [otpTimer, setOtpTimer] = useState<number>(60); // Timer state
    const [otpTimerStart, setOtpTimerStart] = useState(false)
    const [unverifiedContactForm] = useBankContactUnVerifyCreateFormMutation();

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (otpTimerStart) {
            setOtpTimer(60); // Reset timer when OTP is loading
            timer = setInterval(() => {
                setOtpTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        setOtpTimerStart(false)
                        return 0; // Stop timer at 0
                    }
                    return prev - 1; // Decrement timer
                });
            }, 1000);
        }
        return () => clearInterval(timer); // Cleanup on unmount
    }, [otpTimerStart]);

    const handleClose = (formSubmitted: boolean = false) => {
        setMobileVerified(false)
        setOtp('')
        setOtpTimer(60);
        setOtpTimerStart(false)
        setOtpUniqueId('')
        setOpen(false);
    };

    // Add admissionStatus and loanType to initialValues
    const formikPersonal = useFormik({
        initialValues: {
            name: "",
            email: "",
            phoneNumber: "",
            country: "",
            countryCode: "+91",
            onClickName: '',
            amount: 1000000,
            admissionStatus: "",
            loanType: "",
            lenders: 'Prodigy Finance Bank'
        },
        validationSchema: validationSchemaPersonal,
        onSubmit: async (values, { resetForm }) => {
            // setOtpLoading(true);
            // if (!mobileVerified) {
            //     await unverifiedContactForm({
            //         name: values.name,
            //         number: `${values.countryCode}-${values.phoneNumber}`,
            //         email: values.email,
            //         targetCountry: values.country,
            //         websiteUrl: window.location.href,
            //         onClickName,
            //         loanAmount: values.amount,
            //         admissionStatus: values.admissionStatus,
            //         loanType: values.loanType,
            //         lenders: values.lenders
            //     })

            //     sendOtp(values.phoneNumber)

            // } else {
            //     const options = {
            //         method: 'POST',
            //         headers: {
            //             clientId: 'QUY9MNQMOF4SFSU85ZGX84A170ZO17TQ',
            //             clientSecret: 'f5p05lr9gv32m000oyxsmke7j3024lkd',
            //             'Content-Type': 'application/json'
            //         },
            //         body: `{"requestId":"${otpUniqueId}","otp":"${otp}"}` // Ensure otp is a string
            //     };

            //     fetch('https://auth.otpless.app/auth/v1/verify/otp', options)
            //         .then(async (response) => {
            //             if (!response.ok) {
            //                 throw new Error('Network response was not ok');
            //             }
            //             console.log(response);
            //             setOtpLoading(false);
            try {
                await contactForm({
                    name: values.name,
                    number: `${values.countryCode}-${values.phoneNumber}`,
                    email: values.email,
                    targetCountry: values.country,
                    websiteUrl: window.location.href,
                    onClickName,
                    loanAmount: values.amount,
                    admissionStatus: values.admissionStatus,
                    loanType: values.loanType,
                    lenders: values.lenders
                }).unwrap();
                localStorage.setItem("leadForm", JSON.stringify({
                    name: values.name,
                    number: `${values.countryCode}-${values.phoneNumber}`,
                    email: values.email,
                    targetCountry: values.country,
                    websiteUrl: window.location.href,
                    onClickName,
                    loanAmount: values.amount,
                    admissionStatus: values.admissionStatus,
                    loanType: values.loanType,
                    lenders: values.lenders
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
                        number: `${values.countryCode}-${values.phoneNumber}`,
                        email: values.email,
                        targetCountry: values.country,
                        websiteUrl: window.location.href,
                        onClickName,
                        loanAmount: values.amount,
                        admissionStatus: values.admissionStatus,
                        loanType: values.loanType,
                        lenders: values.lenders
                    }));
                    router.push("/success");
                } else {
                    toast.error("Failed to submit the form.", {
                        style: { marginTop: "80px" },
                    });
                }
            }
            //         })
            //         .catch(err => {
            //             console.error(err);
            //             setOtpLoading(false);
            //             toast.error('OTP Verify Failed!', {
            //                 style: {
            //                     marginTop: "80px",
            //                 },
            //             });
            //         });

            // }
        },
    });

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
                'Content-Type': 'application/json'
            },
            body: `{"phoneNumber":"+91${phoneNumber}","expiry":60,"otpLength":4,"channels":["SMS"],"metadata":{"key1":"Data1","key2":"Data2"}}`
        };

        fetch('https://auth.otpless.app/auth/v1/initiate/otp', optionsSentOtp)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json(); // Parse the JSON response
            })
            .then((data) => {
                console.log(data); // Log the API response
                setOtpUniqueId(data.requestId); // Use the requestId from the response
                setOtpLoading(false)
                setOtpTimerStart(true)
                setMobileVerified(true);
                toast.success('OTP Sent!', {
                    style: {
                        marginTop: "80px",
                    },
                });
            })
            .catch(err => {
                console.error(err);
                setOtpLoading(false)
                toast.error('OTP Failed!', {
                    style: {
                        marginTop: "80px",
                    },
                });
            });
    }

    const resendOtp = (phoneNumber: any) => {
        setOtpLoading(true)
        setOtpTimerStart(true)
        sendOtp(phoneNumber)
    }

    // Handlers for amount input and slider
    const handleAmountInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        // Remove all non-digit characters
        const rawValue = event.target.value.replace(/[^0-9]/g, '');
        let value = rawValue === "" ? 0 : Number(rawValue);

        // Use min and max from context
        const minAmount = 1000000;
        const maxAmount = 15000000;

        if (value < minAmount) value = minAmount;
        if (value > maxAmount) value = maxAmount;
        formikPersonal.setFieldValue("amount", value);
    };

    const handleAmountSliderChange = (event: Event, value: number | number[]) => {
        formikPersonal.setFieldValue("amount", value as number);
    };

    // Fixed formatNumber logic: If value is not a number, return empty string. Otherwise, format as Indian number.
    const formatNumber = (value: number | string) => {
        if (value === null || value === undefined || value === "") return "";
        let num = typeof value === "string" ? Number(value.toString().replace(/[^0-9]/g, "")) : value;
        if (isNaN(num)) return "";
        return num.toLocaleString('en-IN');
    };
    return (
        <div className='lg:px-20 md:px-10 px-4'>
            {otpLoading ?
                <div className='mt-10 fixed right-0 top-0 left-0 bottom-0 flex justify-center items-center'>
                    <Image src={LoadingGif} alt='loading-gif' className='' />
                </div>
                :
                <form onSubmit={formikPersonal.handleSubmit}>
                    <div
                        className="flex flex-col lg:flex-row bg-[#FAFCFF] border border-[#4479CE] rounded-xl justify-between items-start md:px-6 p-0 md:py-4 lg:py-4 md:gap-10 gap-4"
                    >
                        <div className='absolute md:right-2 lg:right-4 right-1 top-1 md:top-2' onClick={() => handleClose(false)}>
                            <CloseIcon className='text-black cursor-pointer hover:scale-125' />
                        </div>
                        <div className='flex flex-col justify-between lg:gap-16'>
                            <div className='lg:px-8 px-4 pt-6 lg:pt-0 flex flex-col gap-4 text-start max-w-[600px] mt-2 max-h-[300px]'>
                                <div className='text-[#0169A2] text-base md:text-xl font-semibold'>Find Best Loan Offers from Prodigy Finance</div>
                                <p className='text-xs md:text-sm text-justify'>Dream big? Funding your education shouldn’t hold you back. Loans can feel overwhelming with all the paperwork and delays. EpiCred takes the stress away, guiding you to the right loan with speed and clarity. You focus on your future—we’ll take care of the rest.</p>
                                <div className='flex flex-col gap-4'>
                                    <div className='flex items-center gap-2'>
                                        <CheckCircleIcon className='text-success-500' />
                                        <p className='text-xs md:text-sm text-justify'>
                                            <span className='font-bold'>Transparent Guidance, No Hidden Charges: </span> We break down every detail, so you're never surprised by hidden fees or confusing terms.
                                        </p>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <CheckCircleIcon className='text-success-500' />
                                        <p className='text-xs md:text-sm text-justify'>
                                            <span className='font-bold'>Faster Approvals, Less Hassle: </span> We streamline the entire loan process with each lender. So you get your education loan faster without running in circles.
                                        </p>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <CheckCircleIcon className='text-success-500' />
                                        <p className='text-xs md:text-sm text-justify'>
                                            <span className='font-bold'>Best Deals, Always: </span> EpiCred compares offers across multiple institutions to ensure you get the most student-friendly interest rates and terms.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className='pl-4'>
                                <Image src={CounsellingImage} width={200} height={70} alt='counselling-image' className=' object-cover hidden lg:block' />
                            </div>
                        </div>
                        {!mobileVerified ?
                            (<div className="md:bg-white p-6 md:px-9 px-4 md:rounded-xl w-full lg:max-w-[480px] md:scale-95 flex flex-col gap-4 md:shadow-[0px_16px_32px_0px_rgba(68,121,206,0.16)]">
                                {/* <div className="text-2xl hidden lg:block font-bold mb-4 text-[#02347D]">Book a free counseling session</div> */}
                                {/* Full Name */}
                                <div className="mb-2 relative">
                                    <label htmlFor="name" className="block text-sm font-medium text-[#02347D] mb-1">
                                        Full Name
                                    </label>
                                    <div className='relative'>
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                            <AccountCircleIcon className="text-gray-400" />
                                        </span>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            className="w-full p-2 pl-10 border border-gray-300 rounded-lg"
                                            placeholder="Enter your full name"
                                            value={formikPersonal.values.name}
                                            onChange={formikPersonal.handleChange}
                                        />
                                    </div>
                                    {formikPersonal.touched.name && formikPersonal.errors.name && (
                                        <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.name}</p>
                                    )}
                                </div>
                                {/* Your Email */}
                                <div className="mb-2 relative">
                                    <label htmlFor="email" className="block text-sm font-medium text-[#02347D] mb-1">
                                        Your Email
                                    </label>
                                    <div className='relative'>
                                        <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2">
                                            <div className='bg-gray-400 rounded-full p-1 w-5 h-5 flex items-center justify-center'>
                                                <EmailOutlinedIcon className='text-gray-200 w-4 h-4' />
                                            </div>
                                        </span>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            className="w-full p-2 pl-10 border border-gray-300 rounded-lg"
                                            placeholder="Enter your email"
                                            value={formikPersonal.values.email}
                                            onChange={formikPersonal.handleChange}
                                        />
                                    </div>
                                    {formikPersonal.touched.email && formikPersonal.errors.email && (
                                        <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.email}</p>
                                    )}
                                </div>
                                {/* Mobile Number */}
                                <div className="mb-2 relative">
                                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-[#02347D] mb-1">
                                        Mobile Number
                                    </label>
                                    <div className='relative'>
                                        <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2">
                                            <div className='bg-gray-400 rounded-full p-1 w-5 h-5 flex items-center justify-center'>
                                                <CallTwoToneIcon className='text-gray-200 w-4 h-4' />
                                            </div>
                                        </span>
                                        <input
                                            disabled={mobileVerified}
                                            id="phoneNumber"
                                            name="phoneNumber"
                                            type="text"
                                            className="w-full p-2 pl-10 border border-gray-300 rounded-lg"
                                            placeholder="Enter your mobile number"
                                            value={formikPersonal.values.phoneNumber}
                                            onChange={(e) => {
                                                let value = e.target.value.replace(/^	1|^0/, ''); // Remove +91 or leading 0
                                                formikPersonal.setFieldValue("phoneNumber", value);
                                            }}
                                        />
                                    </div>
                                    {formikPersonal.touched.phoneNumber && formikPersonal.errors.phoneNumber && (
                                        <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.phoneNumber}</p>
                                    )}

                                </div>
                                {/* Service you want (select) */}
                                <div className="mb-2 relative">
                                    <label htmlFor="country" className="block text-sm font-medium text-[#02347D] mb-1">
                                        Country You Want to Study in
                                    </label>
                                    {/* Country select edit option */}
                                    <div className='relative'>
                                        <FormControl fullWidth variant="outlined" size="small">
                                            <Select
                                                id="country"
                                                name="country"
                                                value={formikPersonal.values.country || ""}
                                                onChange={formikPersonal.handleChange}
                                                onBlur={formikPersonal.handleBlur}
                                                startAdornment={
                                                    <InputAdornment position="start">
                                                        <Image src={ServiceIcon} alt='advisor-icon' height={18} width={18} />
                                                    </InputAdornment>
                                                }
                                                sx={{
                                                    borderRadius: 2,
                                                    backgroundColor: 'white',
                                                    '.MuiSelect-select': {
                                                        pl: 0,
                                                        color: !formikPersonal.values.country ? '#9ca3af' : '#000',
                                                        fontSize: 16,
                                                        display: 'flex',
                                                        alignItems: 'center'
                                                    },
                                                    '.MuiOutlinedInput-notchedOutline': {
                                                        borderColor: '#d1d5db'
                                                    }
                                                }}
                                                displayEmpty
                                            >
                                                <MenuItem value="" disabled>
                                                    <span className="text-gray-400">Select a country</span>
                                                </MenuItem>
                                                <MenuItem value="Germany">Germany</MenuItem>
                                                <MenuItem value="USA">USA</MenuItem>
                                                <MenuItem value="UK">UK</MenuItem>
                                                <MenuItem value="Canada">Canada</MenuItem>
                                                <MenuItem value="Australia">Australia</MenuItem>
                                                <MenuItem value="New Zealand">New Zealand</MenuItem>
                                                <MenuItem value="France">France</MenuItem>
                                                <MenuItem value="Ireland">Ireland</MenuItem>
                                                <MenuItem value="Other">Other</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </div>

                                    {formikPersonal.errors.country && (
                                        <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.country}</p>
                                    )}
                                </div>
                                <div className="mb-2 relative">
                                    <ThemeProvider theme={theme}>
                                        <Box className="items-center w-full">
                                            <div className="flex justify-between items-center gap-20 mb-2 p-1 px-0 rounded-md ">
                                                <label
                                                    htmlFor="loan-tenure"
                                                    className=" sm:text-base text-sm text-[#02347D]"
                                                >
                                                    Loan Amount
                                                </label>
                                                <TextField
                                                    id="loan-tenure"
                                                    name='amount'
                                                    value={formatNumber(formikPersonal.values.amount)}
                                                    onChange={handleAmountInputChange}
                                                    size="small"
                                                    className="w-44 bg-[#EDF4FF] text-[#02347D] font-bold rounded-2xl"
                                                    type='text'
                                                    InputProps={{
                                                        startAdornment: (
                                                            <InputAdornment position="start">
                                                                <Image src={PaymentsIcon} height={24} width={24} alt='cash-icon' className='mr-5' />
                                                            </InputAdornment>
                                                        ),
                                                        style: {
                                                            border: "none",
                                                            color: "#4479CE",
                                                            fontWeight: "bold",
                                                        },
                                                    }}
                                                    inputProps={{
                                                        min: 1000000,
                                                        max: 15000000,
                                                        inputMode: "numeric",
                                                        pattern: "[0-9]*"
                                                    }}
                                                    sx={{
                                                        "& .MuiOutlinedInput-root": {
                                                            "& fieldset": {
                                                                border: "none",
                                                            },
                                                        },
                                                    }}
                                                />
                                            </div>
                                            <Slider
                                                value={formikPersonal.values.amount}
                                                min={1000000}
                                                max={15000000}
                                                onChange={handleAmountSliderChange}
                                                aria-label="input-slider"
                                                valueLabelDisplay="auto"
                                                className="flex-grow mx-auto"
                                                marks={marks}
                                                step={100000}
                                                sx={{
                                                    '& .MuiSlider-thumb': {
                                                        backgroundColor: '#02347D'
                                                    },
                                                }}
                                            />
                                            <div className='text-[#6B6B6B] text-xs'>
                                                Minimum 10 lakhs and Maximum 1.5 Cr.
                                            </div>
                                            {formikPersonal.touched.amount && formikPersonal.errors.amount && (
                                                <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.amount}</p>
                                            )}
                                        </Box>
                                    </ThemeProvider>
                                </div>
                                <div className='flex gap-4'>
                                    <div className="mb-2 relative w-full">
                                        <label htmlFor="admissionStatus" className="block text-sm font-medium text-[#02347D] mb-1">
                                            Status of Admission
                                        </label>
                                        <div className='relative'>
                                            <FormControl fullWidth variant="outlined" size="small">
                                                <Select
                                                    id="admissionStatus"
                                                    name="admissionStatus"
                                                    value={formikPersonal.values.admissionStatus || ""}
                                                    onChange={formikPersonal.handleChange}
                                                    onBlur={formikPersonal.handleBlur}
                                                    startAdornment={
                                                        <InputAdornment position="start">
                                                            <Image src={AdmissionIcon} alt='advisor-icon' height={18} width={18} style={{ marginRight: 8 }} />
                                                        </InputAdornment>
                                                    }
                                                    displayEmpty
                                                    sx={{
                                                        borderRadius: 2,
                                                        backgroundColor: 'white',
                                                        '.MuiSelect-select': {
                                                            pl: 0,
                                                            color: !formikPersonal.values.admissionStatus ? '#9ca3af' : '#000',
                                                            fontSize: 16,
                                                            display: 'flex',
                                                            alignItems: 'center'
                                                        },
                                                        '.MuiOutlinedInput-notchedOutline': {
                                                            borderColor: '#d1d5db'
                                                        }
                                                    }}
                                                >
                                                    <MenuItem value="" disabled>
                                                        <span className="text-gray-400">Select status</span>
                                                    </MenuItem>
                                                    <MenuItem value="Admitted">Admitted</MenuItem>
                                                    <MenuItem value="Applied">Applied</MenuItem>
                                                    <MenuItem value="Offer Letter">Offer Letter</MenuItem>
                                                    <MenuItem value="Other">Other</MenuItem>
                                                </Select>
                                            </FormControl>
                                        </div>
                                        {formikPersonal.touched.admissionStatus && formikPersonal.errors.admissionStatus && (
                                            <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.admissionStatus}</p>
                                        )}
                                    </div>
                                    <div className="mb-2 relative w-full">
                                        <label htmlFor="loanType" className="block text-sm font-medium text-[#02347D] mb-1">
                                            Loan Type
                                        </label>
                                        <div className='relative'>
                                            <FormControl fullWidth variant="outlined" size="small">
                                                <Select
                                                    id="loanType"
                                                    name="loanType"
                                                    value={formikPersonal.values.loanType || ""}
                                                    onChange={formikPersonal.handleChange}
                                                    onBlur={formikPersonal.handleBlur}
                                                    startAdornment={
                                                        <InputAdornment position="start">
                                                            <Image src={LoanIcon} alt='advisor-icon' height={18} width={18} style={{ marginRight: 8 }} />
                                                        </InputAdornment>
                                                    }
                                                    displayEmpty
                                                    sx={{
                                                        borderRadius: 2,
                                                        backgroundColor: 'white',
                                                        '.MuiSelect-select': {
                                                            pl: 0,
                                                            color: !formikPersonal.values.loanType ? '#9ca3af' : '#000',
                                                            fontSize: 16,
                                                            display: 'flex',
                                                            alignItems: 'center'
                                                        },
                                                        '.MuiOutlinedInput-notchedOutline': {
                                                            borderColor: '#d1d5db'
                                                        }
                                                    }}
                                                >
                                                    <MenuItem value="" disabled>
                                                        <span className="text-gray-400">Select loan type</span>
                                                    </MenuItem>
                                                    <MenuItem value="Secured">Secured</MenuItem>
                                                    <MenuItem value="Unsecured">Unsecured</MenuItem>
                                                    <MenuItem value="Both">Both</MenuItem>
                                                </Select>
                                            </FormControl>
                                        </div>
                                        {formikPersonal.touched.loanType && formikPersonal.errors.loanType && (
                                            <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.loanType}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full flex flex-col gap-9">
                                    <button
                                        type="submit"
                                        className={`font-bold  text-white py-2 rounded-lg bg-custom-effect w-full`}
                                    >
                                        Submit Now
                                    </button>
                                </div>
                            </div>)
                            :
                            (<div className='p-4 sm:p-6 w-full flex flex-col gap-6 lg:max-w-[480px] md:bg-white md:shadow-[0px_16px_32px_0px_rgba(68,121,206,0.16)]  md:rounded-xl' >
                                <div className='absolute right-2 top-2 border rounded-lg' onClick={() => handleClose(false)}>
                                    <CloseIcon className='text-black cursor-pointer hover:scale-125' />
                                </div>
                                <div className='flex flex-col gap-2'>
                                    <p className='text-base md:text-2xl text-[#525252]'>Verify your mobile number</p>
                                    <div className='text-xs md:text-sm'>
                                        Enter the OTP sent to <span className='text-[#4479CE]'>{formikPersonal.values.phoneNumber}</span>
                                    </div>
                                </div>
                                <div className='mx-auto'>
                                    <OTP separator={<span>-</span>} value={otp} onChange={setOtp} length={4} />
                                </div>
                                <button
                                    type="submit"
                                    disabled={otp.length !== 4}
                                    className={`font-bold text-white py-2 w-full rounded-lg ${otp.length !== 4 ? 'bg-slate-400' : 'bg-custom-effect'}`}
                                >
                                    Verify
                                </button>
                                <div className='text-center text-xs md:text-sm'>
                                    {otpTimer > 0 ? `Resend OTP in (${otpTimer} sec)` : <button className='underline text-blue-600' type='button' onClick={() => resendOtp(formikPersonal.values.phoneNumber)}>Resend OTP</button>}
                                </div>
                            </div>)
                        }
                    </div>
                </form>
            }
        </div>
    );
};

export default ProdigyLenderForm;
