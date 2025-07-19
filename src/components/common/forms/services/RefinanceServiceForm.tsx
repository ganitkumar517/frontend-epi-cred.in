
import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useContactFormMutation, useUnverifiedContactFormMutation } from "@/store/api/homeApi";
import toast from "react-hot-toast";
import Image from 'next/image';
import { Box, createTheme, Dialog, InputAdornment, Slider, TextField, ThemeProvider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation';
import OTP from '@/constants/OtpInput';
import LoadingGif from '../../../../../public/icons/loading.gif';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CounsellingImage from '../../../../../public/services/refinance.webp'
// import UserIcon from '../../../../../public/icons/profile_icons.webp'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CallTwoToneIcon from '@mui/icons-material/CallTwoTone';
import ServiceIcon from '../../../../../public/services/lender_icon.webp'; ``
import AdmissionIcon from '../../../../../public/icons/admision.webp';
import LoanIcon from '../../../../../public/icons/loan.webp';
import PaymentsIcon from '@/../public/icons/cash.webp';
type ClaimFormDialogProps = {
    isShow: boolean;
    onClose: (formSubmitted: boolean) => void;
    prize: string | undefined; // Use lowercase `string` 
    leadBySource: string; // Use lowercase `string`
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
    lender: Yup.string().required("Required"),
    // countryCode: Yup.string().required("Required"),
    interest: Yup.number()
        .min(0, "Present ROI must be at least 0")
        .max(25, "Present ROI must be at most 25")
        .required("Present ROI is required"),
    // admissionStatus: Yup.string().required("Required"),
    // loanType: Yup.string().required("Required"),
});

const marks = [
    { value: 1000000, label: '10L' },
    { value: 5000000, label: '' },
    { value: 10000000, label: '' },
    { value: 15000000, label: '1.5Cr' },
];

const RefinanceServiceForm = ({
    isShow,
    onClose,
    prize,
    leadBySource,
    onClickName,
}: ClaimFormDialogProps) => {
    const [open, setOpen] = useState(false);
    const [contactForm, { isLoading }] = useContactFormMutation();
    const router = useRouter();
    const [mobileVerified, setMobileVerified] = useState<boolean>(false);
    const [otpUniqueId, setOtpUniqueId] = useState('');
    const [otp, setOtp] = React.useState('');
    const [otpLoading, setOtpLoading] = useState(false)
    const [otpTimer, setOtpTimer] = useState<number>(60); // Timer state
    const [otpTimerStart, setOtpTimerStart] = useState(false)
    const [unverifiedContactForm] = useUnverifiedContactFormMutation();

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
        onClose(formSubmitted);
    };

    // Add lender and interest to initialValues
    const formikPersonal = useFormik({
        initialValues: {
            name: "",
            email: "",
            phoneNumber: "",
            // country: "",
            countryCode: "+91",
            onClickName: '',
            // amount: 1000000,
            // admissionStatus: "",
            // loanType: "",
            lender: "",
            interest: 0,
        },
        validationSchema: validationSchemaPersonal,
        onSubmit: async (values, { resetForm }) => {
            setOtpLoading(true);
            if (!mobileVerified) {
                await unverifiedContactForm({
                    name: values.name,
                    number: `${values.countryCode}-${values.phoneNumber}`,
                    email: values.email,
                    // targetCountry: values.country,
                    leadBySource,
                    price: prize,
                    onClickName,
                    // amount: values.amount,
                    // admissionStatus: values.admissionStatus,
                    // loanType: values.loanType,
                    lender: values.lender,
                    interest: values.interest,
                })

                sendOtp(values.phoneNumber)

            } else {
                const options = {
                    method: 'POST',
                    headers: {
                        clientId: 'QUY9MNQMOF4SFSU85ZGX84A170ZO17TQ',
                        clientSecret: 'f5p05lr9gv32m000oyxsmke7j3024lkd',
                        'Content-Type': 'application/json'
                    },
                    body: `{"requestId":"${otpUniqueId}","otp":"${otp}"}` // Ensure otp is a string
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
                                number: `${values.countryCode}-${values.phoneNumber}`,
                                email: values.email,
                                // targetCountry: values.country,
                                leadBySource,
                                price: prize,
                                onClickName,
                                // amount: values.amount,
                                // admissionStatus: values.admissionStatus,
                                // loanType: values.loanType,
                                lender: values.lender,
                                interest: values.interest,
                            }).unwrap();
                            localStorage.setItem("leadForm", JSON.stringify({
                                name: values.name,
                                number: `${values.countryCode}-${values.phoneNumber}`,
                                email: values.email,
                                // targetCountry: values.country,
                                leadBySource,
                                price: prize,
                                onClickName,
                                // amount: values.amount,
                                // admissionStatus: values.admissionStatus,
                                // loanType: values.loanType,
                                lender: values.lender,
                                interest: values.interest,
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
                                    // targetCountry: values.country,
                                    leadBySource,
                                    price: prize,
                                    onClickName,
                                    // amount: values.amount,
                                    // admissionStatus: values.admissionStatus,
                                    // loanType: values.loanType,
                                    lender: values.lender,
                                    interest: values.interest,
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
                            style: {
                                marginTop: "80px",
                            },
                        });
                    });

            }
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
        let value = event.target.value === "" ? 0 : Number(event.target.value);
        if (value < 0) value = 0;
        if (value > 25) value = 25;
        formikPersonal.setFieldValue("interest", value);
    };

    const handleAmountSliderChange = (event: Event, value: number | number[]) => {
        formikPersonal.setFieldValue("interest", value as number);
    };

    return (
        <div className='lg:px-20 md:px-10 px-4'>
            {open && (
                <>
                    {otpLoading ?
                        <div className='mt-10 fixed right-0 top-0 left-0 bottom-0 flex justify-center items-center'>
                            <Image src={LoadingGif} alt='loading-gif' className='' />
                        </div>
                        :
                        <form onSubmit={formikPersonal.handleSubmit}>
                            <div
                                className="flex flex-col lg:flex-row bg-[#FAFCFF] border border-[#4479CE] rounded-xl justify-between items-center md:px-6 p-0 md:py-4 lg:py-4 md:gap-10 gap-4"
                            >
                                <div className='absolute md:right-2 lg:right-4 right-1 top-1 md:top-2' onClick={() => handleClose(false)}>
                                    <CloseIcon className='text-black cursor-pointer hover:scale-125' />
                                </div>
                                <div className='flex flex-col justify-between lg:gap-16'>
                                    <div className='lg:px-8 px-4 pt-6 lg:pt-0 flex flex-col gap-4 text-start max-w-[600px] mt-2 max-h-[300px]'>
                                        <div className='text-[#02347D] text-base md:text-xl font-semibold'>Refinance Your Existing Student Loan</div>
                                        <p className='text-xs md:text-sm text-justify'>Loan EMIs dragging you down after graduation? We help you refinance and reduce that burden. Lower your interest, free up your budget, and take control of your future with smarter repayment options.</p>
                                        <div className='flex flex-col gap-4'>
                                            <div className='flex items-center gap-2'>
                                                <CheckCircleIcon className='text-success-500' />
                                                <p className='text-xs md:text-sm text-justify'>
                                                    Lower your monthly payments.
                                                </p>
                                            </div>
                                            <div className='flex items-center gap-2'>
                                                <CheckCircleIcon className='text-success-500' />
                                                <p className='text-xs md:text-sm text-justify'>
                                                    Combine multiple loans into one – easier to manage.
                                                </p>
                                            </div>
                                            <div className='flex items-center gap-2'>
                                                <CheckCircleIcon className='text-success-500' />
                                                <p className='text-xs md:text-sm text-justify'>
                                                    Get more time to repay – on your terms.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='pl-4'>
                                        <Image src={CounsellingImage} width={320} height={320} alt='counselling-image' className=' object-cover hidden lg:block' />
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
                                            <label htmlFor="presentLender" className="block text-sm font-medium text-[#02347D] mb-1">
                                                Present Lender
                                            </label>
                                            <div className='relative'>
                                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                    <Image src={ServiceIcon} alt='advisor-icon' height={18} width={18} />
                                                </span>
                                                <select
                                                    id="presentLender"
                                                    name="presentLender"
                                                    className={`w-full p-2 pl-10 border border-gray-300 rounded-lg h-11 ${!formikPersonal.values.lender ? 'text-gray-400' : 'text-black'}`}
                                                    value={formikPersonal.values.lender || ""}
                                                    onChange={formikPersonal.handleChange}
                                                    onBlur={formikPersonal.handleBlur}
                                                >
                                                    <option value="" disabled className="text-gray-400">Select your present lender</option>
                                                    <option value="HDFC" className="text-black">Credila</option>
                                                    <option value="Axis Bank" className="text-black">Axis Bank</option>
                                                    <option value="ICICI Bank" className="text-black">ICICI Bank</option>
                                                    <option value="State Bank of India" className="text-black">State Bank of India</option>
                                                    <option value="Bank of Baroda" className="text-black">Bank of Baroda</option>
                                                    <option value="Union Bank" className="text-black">Union Bank</option>
                                                    <option value="Avanse" className="text-black">Avanse</option>
                                                    <option value="InCred" className="text-black">InCred</option>
                                                    <option value="Auxilo" className="text-black">Auxilo</option>
                                                    <option value="IDFC" className="text-black">IDFC First Bank</option>
                                                    <option value="Leap Finance" className="text-black">Leap Finance</option>
                                                    <option value="Prodigy" className="text-black">Prodigy</option>
                                                    <option value="PNB" className="text-black">PNB</option>
                                                    <option value="Propelld" className="text-black">Propelld</option>
                                                    <option value="Tata Capital" className="text-black">Tata Capital</option>
                                                    <option value="Other" className="text-black">Other</option>
                                                </select>
                                            </div>
                                            {formikPersonal.errors.lender && (
                                                <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.lender}</p>
                                            )}
                                        </div>
                                        <div className="mb-2 relative">
                                            <ThemeProvider theme={theme}>
                                                <Box className="items-center w-full">
                                                    <div className="flex justify-between items-center gap-20 mb-2 p-1 px-0 rounded-md ">
                                                        <label
                                                            htmlFor="presentRoi"
                                                            className=" sm:text-base text-sm text-[#02347D]"
                                                        >
                                                            Present ROI
                                                        </label>
                                                        <TextField
                                                            id="presentRoi"
                                                            name='presentRoi'
                                                            value={formikPersonal.values.interest === 0 ? 0 : formikPersonal.values.interest}
                                                            onChange={handleAmountInputChange}
                                                            size="small"
                                                            className="w-28 bg-[#EDF4FF] text-[#02347D] font-bold rounded-2xl"
                                                            // placeholder=""
                                                            InputProps={{
                                                                endAdornment: (
                                                                    <InputAdornment position="end">
                                                                        <span className='font-bold text-[#02347D]'>%</span>
                                                                    </InputAdornment>
                                                                ),
                                                                style: {
                                                                    border: "none",
                                                                    color: "#4479CE",
                                                                    fontWeight: "bold",
                                                                },
                                                            }}
                                                            inputProps={{
                                                                min: 0,
                                                                max: 25,
                                                                type: "number",
                                                                step: "0.01"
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
                                                        value={formikPersonal.values.interest}
                                                        min={0}
                                                        max={25}
                                                        onChange={handleAmountSliderChange}
                                                        aria-label="input-slider"
                                                        valueLabelDisplay="auto"
                                                        className="flex-grow mx-auto"
                                                        marks={marks}
                                                        step={0.01}
                                                        sx={{
                                                            '& .MuiSlider-thumb': {
                                                                backgroundColor: '#02347D'
                                                            },
                                                        }}
                                                    />
                                                    {formikPersonal.touched.interest && formikPersonal.errors.interest && (
                                                        <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.interest}</p>
                                                    )}
                                                </Box>
                                            </ThemeProvider>
                                        </div>
                                        {/* <div className='flex gap-4'>
                                            <div className="mb-2 relative w-full">
                                                <label htmlFor="admissionStatus" className="block text-sm font-medium text-[#02347D] mb-1">
                                                    Status of Admission
                                                </label>
                                                <div className='relative'>
                                                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                        <Image src={AdmissionIcon} alt='advisor-icon' height={18} width={18} />
                                                    </span>
                                                    <select
                                                        id="admissionStatus"
                                                        name="admissionStatus"
                                                        className={`w-full p-2 pl-10 border border-gray-300 rounded-lg h-11 ${!formikPersonal.values.admissionStatus ? 'text-gray-400' : 'text-black'}`}
                                                        value={formikPersonal.values.admissionStatus || ""}
                                                        onChange={formikPersonal.handleChange}
                                                        onBlur={formikPersonal.handleBlur}
                                                    >
                                                        <option value="" disabled className="text-gray-400">Select status</option>
                                                        <option value="Admitted" className="text-black">Admitted</option>
                                                        <option value="Applied" className="text-black">Applied</option>
                                                        <option value="Offer Letter" className="text-black">Offer Letter</option>
                                                        <option value="Other" className="text-black">Other</option>
                                                    </select>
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
                                                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                                        <Image src={LoanIcon} alt='advisor-icon' height={18} width={18} />
                                                    </span>
                                                    <select
                                                        id="loanType"
                                                        name="loanType"
                                                        className={`w-full p-2 pl-10 border border-gray-300 rounded-lg h-11 ${!formikPersonal.values.loanType ? 'text-gray-400' : 'text-black'}`}
                                                        value={formikPersonal.values.loanType || ""}
                                                        onChange={formikPersonal.handleChange}
                                                        onBlur={formikPersonal.handleBlur}
                                                    >
                                                        <option value="" disabled className="text-gray-400">Select loan type</option>
                                                        <option value="Secured" className="text-black">Secured</option>
                                                        <option value="Unsecured" className="text-black">Unsecured</option>
                                                        <option value="Both" className="text-black">Both</option>
                                                    </select>
                                                </div>
                                                {formikPersonal.touched.loanType && formikPersonal.errors.loanType && (
                                                    <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.loanType}</p>
                                                )}
                                            </div>
                                        </div> */}
                                        <div className="w-full flex flex-col gap-9">
                                            <button
                                                type="submit"
                                                className={`font-bold  text-white py-2 rounded-lg bg-custom-effect w-full`}
                                            >
                                                Get a Better Deal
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
                </>
            )}
        </div>
    );
};

export default RefinanceServiceForm;
