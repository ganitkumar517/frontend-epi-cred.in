import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useContactFormMutation, useUnverifiedContactFormMutation } from "@/store/api/homeApi";
import toast from "react-hot-toast";
import Image from 'next/image';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation';
import OTP from '@/constants/OtpInput';
import LoadingGif from '../../../../public/icons/loading.gif';

type ClaimFormDialogProps = {
    isShow: boolean;
    onClose: (formSubmitted: boolean) => void;
    prize: string | undefined;
    leadBySource: string;
    country: string;
    onClickName: string;
};

const currencies = [
    { code: "IN", countryCode: "+91" },
    { code: "US", countryCode: "+1" },
    { code: "GB", countryCode: "+44" },
];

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
});

const ContactForm = ({
    isShow,
    onClose,
    prize,
    leadBySource,
    country,
    onClickName
}: ClaimFormDialogProps) => {
    const [open, setOpen] = useState(false);
    const [contactForm, { isLoading }] = useContactFormMutation();
    const router = useRouter();
    const [mobileVerified, setMobileVerified] = useState<boolean>(false);
    const [otpUniqueId, setOtpUniqueId] = useState('');
    const [otp, setOtp] = React.useState('');
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpTimer, setOtpTimer] = useState<number>(60);
    const [otpTimerStart, setOtpTimerStart] = useState(false);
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
        setOpen(true); // Always show by default
    }, []);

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
            country: country || "United States",
            countryCode: "+91",
            onclickName: '',
        },
        validationSchema: validationSchemaPersonal,
        enableReinitialize: true,
        onSubmit: async (values, { resetForm }) => {
            setOtpLoading(true);
            if (!mobileVerified) {
                await unverifiedContactForm({
                    name: values.name,
                    number: `${values.countryCode}-${values.phoneNumber}`,
                    email: values.email,
                    targetCountry: values.country,
                    leadBySource,
                    price: prize,
                    onClickName
                });

                sendOtp(values.phoneNumber);
            } else {
                const options = {
                    method: 'POST',
                    headers: {
                        clientId: 'QUY9MNQMOF4SFSU85ZGX84A170ZO17TQ',
                        clientSecret: 'f5p05lr9gv32m000oyxsmke7j3024lkd',
                        'Content-Type': 'application/json'
                    },
                    body: `{"requestId":"${otpUniqueId}","otp":"${otp}"}`
                };

                fetch('https://auth.otpless.app/auth/v1/verify/otp', options)
                    .then(async (response) => {
                        if (!response.ok) {
                            throw new Error('Network response was not ok');
                        }
                        setOtpLoading(false);
                        try {
                            await contactForm({
                                name: values.name,
                                number: `${values.countryCode}-${values.phoneNumber}`,
                                email: values.email,
                                targetCountry: values.country,
                                leadBySource,
                                price: prize,
                                onClickName
                            }).unwrap();
                            localStorage.setItem("leadForm", JSON.stringify({
                                name: values.name,
                                number: `${values.countryCode}-${values.phoneNumber}`,
                                email: values.email,
                                targetCountry: values.country,
                                leadBySource,
                                price: prize,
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
                                    number: `${values.countryCode}-${values.phoneNumber}`,
                                    email: values.email,
                                    targetCountry: values.country,
                                    leadBySource,
                                    price: prize,
                                    onClickName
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
                return response.json();
            })
            .then((data) => {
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

    return (
        <div className='lg:px-20 md:px-10 px-4'>
            {open && (
                <>
                    {otpLoading ? (
                        <div className=' fixed right-0 top-0 left-0 bottom-0 flex justify-center items-center'>
                            <Image src={LoadingGif} alt='loading-gif' className='' />
                        </div>
                    ) : (
                        <form onSubmit={formikPersonal.handleSubmit}>
                            {!mobileVerified ? (
                                <div
                                    className="flex flex-col sm:flex-row lg:bg-[#02347D] items-start justify-center md:px-6 p-0 md:py-4 lg:py-8"
                                    style={{
                                        backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/HomePage/q8ccsxkaixleuysefc8i')",
                                        backgroundSize: "cover",
                                    }}
                                >
                                    <div className='absolute md:right-2 lg:right-4 right-1 top-1 md:top-2' onClick={() => handleClose(false)}>
                                        <CloseIcon className='text-black md:text-white cursor-pointer hover:scale-125' />
                                    </div>
                                    <div className='lg:px-8 hidden md:block text-start'>
                                        <Image src='/icons/white-logo.svg' alt='EpiCred Logo' width={217} height={64} />
                                        <div className='text-white text-lg sm:text ary-3xl font-semibold py-4 sm:py-8'>Your Study Dreams Start Here!</div>
                                        <p className='text-white text-xs sm:text-lg text-justify py-2 sm:py-4'>Fill in your details and take the first step toward securing your education loan with EpiCred.</p>
                                        <p className='text-white text-xs sm:text-lg text-justify py-4 sm:pt-44'>Let's make it happen—together!</p>
                                    </div>
                                    <div className="bg-[#F5F6F7] p-6 px-4 md:rounded-lg shadow-lg w-full lg:w-[600px] md:scale-95">
                                        <div className="text-2xl font-bold mb-4">Fill your details to apply</div>
                                        <div className="mb-2">
                                            <label htmlFor="prize" className="block text-sm font-medium text-gray-700 mb-1">
                                                Type
                                            </label>
                                            <input
                                                id="prize"
                                                name="prize"
                                                type="text"
                                                className="w-full p-2 border border-gray-300 rounded-lg"
                                                value={prize || "Download Brochure"}
                                                disabled
                                            />
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                                Full Name
                                            </label>
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                className="w-full p-2 border border-gray-300 rounded-lg"
                                                value={formikPersonal.values.name}
                                                onChange={formikPersonal.handleChange}
                                            />
                                            {formikPersonal.touched.name && formikPersonal.errors.name && (
                                                <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.name}</p>
                                            )}
                                        </div>
                                        <div className="mb-2 flex flex-col gap-2">
                                            <div>
                                                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
                                                    Mobile number
                                                </label>
                                                <input
                                                    disabled={mobileVerified}
                                                    id="phoneNumber"
                                                    name="phoneNumber"
                                                    type="text"
                                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                                    value={formikPersonal.values.phoneNumber}
                                                    onChange={(e) => {
                                                        let value = e.target.value.replace(/^\+91|^0/, '');
                                                        formikPersonal.setFieldValue("phoneNumber", value);
                                                    }}
                                                />
                                                {formikPersonal.touched.phoneNumber && formikPersonal.errors.phoneNumber && (
                                                    <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.phoneNumber}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                                Email
                                            </label>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                className="w-full p-2 border border-gray-300 rounded-lg"
                                                value={formikPersonal.values.email}
                                                onChange={formikPersonal.handleChange}
                                            />
                                            {formikPersonal.touched.email && formikPersonal.errors.email && (
                                                <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.email}</p>
                                            )}
                                        </div>
                                        <div className="mb-2">
                                            <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                                                Target Country
                                            </label>
                                            <select
                                                id="country"
                                                name="country"
                                                className="w-full p-2 border border-gray-300 rounded-lg"
                                                value={formikPersonal.values.country}
                                                onChange={formikPersonal.handleChange}
                                            >
                                                {popularCountries.map((country) => (
                                                    <option key={country.code} value={country.name}>
                                                        {country.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {formikPersonal.touched.country && formikPersonal.errors.country && (
                                                <p className="text-sm text-red-500 mt-1">{formikPersonal.errors.country}</p>
                                            )}
                                        </div>
                                        <div className="flex justify-between space-x-4 pt-2">
                                            <button
                                                type="button"
                                                className="border-gradient py-2 w-32 rounded-lg"
                                                onClick={() => handleClose(false)}
                                            >
                                                <div className="text-gradient font-bold">Cancel</div>
                                            </button>
                                            <button
                                                type="submit"
                                                className={`font-bold text-white py-2 w-32 rounded-lg bg-custom-effect`}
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
                                        className={`font-bold text-white py-2 w-full rounded-lg ${otp.length !== 4 ? 'bg-slate-400' : 'bg-custom-effect'}`}
                                    >
                                        Verify
                                    </button>
                                    <div className='text-center text-xs md:text-base'>
                                        {otpTimer > 0 ? `Resend OTP in (${otpTimer} sec)` : <button className='underline text-blue-600' type='button' onClick={() => resendOtp(formikPersonal.values.phoneNumber)}>Resend OTP</button>}
                                    </div>
                                </div>
                            )}
                        </form>
                    )}
                </>
            )}
        </div>
    );
};

export default ContactForm;