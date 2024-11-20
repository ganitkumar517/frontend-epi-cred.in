"use client";

import React, { useState } from "react";

const OtpResponsiveCustom = () => {
  const [emailVerified, setEmailVerified] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);

  return (
    <div className="pl-6 pt-20">
      <div className="flex flex-col justify-center items-center gap-6  w-full scale-[80%] ">
        <h1 className="sm:text-3xl text-xl text-[#525252] font-bold py-2">
          Please verify your Email and Mobile number
        </h1>
        <div className=" pt-16">
          <div className="flex gap-8 items-center ">
            <div className="text-2xl  font-bold w-[250px]">Email</div>
            <div className="flex gap-3">
              <button
                type="button"
                className="bg-white border-gradient p-2 sm:w-[120px] rounded-lg font-bold hover:scale-105 transition-custom"
                onClick={() => setEmailVerified(true)}
                disabled={emailVerified}
              >
                <div className="text-gradient">
                  {emailVerified ? "Verified" : "Verify"}
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-4 ">
          <div className="flex gap-8 items-center ">
            <div className="text-2xl font-bold w-[250px]  ">Mobile Number</div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="bg-white border-gradient p-2 sm:w-[120px] rounded-lg font-bold hover:scale-105 transition-custom"
                onClick={() => setMobileVerified(true)}
                disabled={mobileVerified}
              >
                <div className="text-gradient">
                  {mobileVerified ? "Verified" : "Verify"}
                </div>
              </button>
            </div>
          </div>
        </div>
        <button
        type="submit"
          className={` bg-custom-effect p-2 mt-10 w-[400px] h-[50px] rounded-lg text-white font-bold hover:scale-105 transition-custom ${
            emailVerified && mobileVerified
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

export default OtpResponsiveCustom;
