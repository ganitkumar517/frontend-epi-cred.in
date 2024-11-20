import React, { useEffect, useState } from 'react'
import Image from "next/image";
import BannerImage from "../../../public/auth/bannerGirl.svg";
import Logo from "../../../public/auth/Logo&tagline.svg";
import "./styles.css";
import { useSearchParams } from 'next/navigation';
import { useFormik } from 'formik';
import CheckIcon from '@mui/icons-material/Check';
import PhoneValidation from '@/utils/otp-validation/PhoneValidation';
import EmailValidation from '@/utils/otp-validation/EmailValidation';
import { useVerifyEmailMutation, useVerifyPhoneNumberMutation } from '@/store/api/authApi';
import { useRouter } from 'next/navigation'
import NotFound from '@/app/not-found';

const VerifyDetails = () => {
    const searchParam = useSearchParams();
    const userId = searchParam.get('userId');
    const isPhoneverified = searchParam.get('isPhoneverified') === 'true';
    const isEmailverified = searchParam.get('isEmailverified') === 'true';
    const [verifyEmail] = useVerifyEmailMutation();
    const [verifyPhoneNumber] = useVerifyPhoneNumberMutation();
    const [emailVerified, setEmailVerified] = useState<boolean>(isEmailverified);
    const [mobileVerified, setMobileVerified] = useState<boolean>(isPhoneverified);


    const formik = useFormik({
        initialValues: {
            email: "",
            phoneNumber: "",
        },
        onSubmit: (values) => {
            console.log("Form Submitted", values);
            if (userId) {
                if (!isPhoneverified) {
                    verifyPhoneNumber({ userId, phoneNumber: values.phoneNumber });
                }
                if (!isEmailverified) {
                    verifyEmail({ userId, email: values.email });
                }
            } else {
                console.error("Missing userId");
            }

            if (typeof window !== "undefined") {
                window.location.href = '/dashboard'
            }

        },
    });

    if (!userId) {
        return <NotFound />
    }
    return (
        <div className=" flex justify-center items-center h-screen ">
            <div className=' w-1/2 hidden lg:block'>
                <div className=" flex flex-col justify-between items-center h-screen py-20">
                    <Image src={Logo} width={200} height={80} alt="logo" />
                    <Image
                        src={BannerImage}
                        width={350}
                        height={300}
                        alt="bannerImage"
                    />
                </div>

            </div>
            <div className='lg:w-1/2 w-full h-full '>
                <div className="flex flex-col justify-center  gap-6  w-full lg:bg-[#F5F9FF] h-full ">
                    <div className="-mt-20 lg:mt-0  flex flex-col  items-center">
                        <Image src={Logo} width={200} height={80} alt="logo" className="pb-20 block lg:hidden" />
                        <h1 className="sm:text-3xl text-xl px-2 text-center text-[#525252] font-bold py-8">
                            Please verify your details
                        </h1>
                        <div className="flex justify-center items-center ">
                            <form onSubmit={formik.handleSubmit}>
                                <div className="pt-6 lg:pt-16">
                                    <div className="flex gap-8 items-center ">
                                        <div className="text-xl text-[#525252] w-full lg:w-[250px] text-start">
                                            Email
                                        </div>
                                        <div className="flex gap-3">
                                            {emailVerified ?
                                                <button
                                                    type="button"
                                                    className="bg-white border-gradient p-2 sm:w-[120px] rounded-lg font-bold hover:scale-105 transition-custom"
                                                    disabled={emailVerified}
                                                >
                                                    <div className="text-gradient flex gap-1 items-center">
                                                        <CheckIcon className="text-success-300" /> Verified
                                                    </div>
                                                </button>
                                                : <EmailValidation setEmailVerified={setEmailVerified} formik={formik} />
                                            }
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-4 ">
                                    <div className="flex gap-8 items-center ">
                                        <div className="text-xl text-[#525252] w-full lg:w-[250px] text-start">
                                            Mobile Number
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {mobileVerified ?
                                                <button
                                                    type="button"
                                                    className="bg-white border-gradient p-2 sm:w-[120px] rounded-lg font-bold hover:scale-105 transition-custom"
                                                    disabled={mobileVerified}
                                                >
                                                    <div className="text-gradient flex gap-1 items-center">
                                                        <CheckIcon className="text-success-300" /> Verified
                                                    </div>
                                                </button>
                                                : <PhoneValidation setMobileVerified={setMobileVerified} formik={formik} />}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    className={` bg-custom-effect p-2 mt-10 w-full lg:w-[400px] h-[48px] rounded-lg text-white font-bold hover:scale-105 transition-custom ${emailVerified && mobileVerified
                                        ? "shin"
                                        : "opacity-50 cursor-not-allowed"
                                        }`}
                                    disabled={!emailVerified || !mobileVerified}
                                >
                                    Get Started
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VerifyDetails
