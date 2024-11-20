"use client";

import EmailValidation from "@/utils/otp-validation/EmailValidation";
import PhoneValidation from "@/utils/otp-validation/PhoneValidation";
import React, { useState } from "react";
import CheckIcon from '@mui/icons-material/Check';

const OtpCustom = ({ formik }: { formik: any }) => {
  const [emailVerified, setEmailVerified] = useState<boolean>(false);
  const [mobileVerified, setMobileVerified] = useState<boolean>(false);

  return (
    <div className=" ">
      <div className="flex flex-col justify-center items-center gap-6  w-full  ">
        <h1 className="text-2xl text-[#525252] font-bold py-2 ">
          Please verify your Email and Mobile number
        </h1>
        <div className=" pt-16">
          <div className="flex gap-8 items-center ">
            <div className="text-xl text-[#525252] w-[250px] text-start">
              Email
            </div>
            <div className="flex gap-3">
              {emailVerified ?
                <button
                  type="button"
                  className="bg-white border-gradient p-2 sm:w-[120px] rounded-lg font-bold hover:scale-105 transition-custom"
                  disabled={emailVerified}
                >
                  <div className="text-gradient">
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
            <div className="text-xl text-[#525252] w-[250px] text-start">
              Mobile Number
            </div>
            <div className="flex items-center gap-3">
              {mobileVerified ?
                <button
                  type="button"
                  className="bg-white border-gradient p-2 sm:w-[120px] rounded-lg font-bold hover:scale-105 transition-custom"
                  disabled={mobileVerified}
                >
                  <div className="text-gradient">
                    <CheckIcon className="text-success-300" /> Verified
                  </div>
                </button>
                : <PhoneValidation setMobileVerified={setMobileVerified} formik={formik} />}
            </div>
          </div>
        </div>
        <button
          type="submit"
          className={` bg-custom-effect p-2 mt-10 w-[400px] h-[48px] rounded-lg text-white font-bold hover:scale-105 transition-custom ${emailVerified && mobileVerified
            ? "shin"
            : "opacity-50 cursor-not-allowed"
            }`}
          disabled={!emailVerified || !mobileVerified}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default OtpCustom;



