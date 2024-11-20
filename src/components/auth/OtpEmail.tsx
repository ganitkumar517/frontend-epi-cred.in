import React, { useState } from "react";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Logo from "../../../public/auth/Logo&tagline.svg";
import Image from "next/image";

const OtpEmail = () => {
  const [mobileVerified, setMobileVerified] = useState(false);

  return (
     <div className="flex flex-col justify-center  gap-6  w-full bg-[#F5F9FF]  h-full ">
        <div className="pt-28  flex flex-col justify-center items-center">
        <Image src={Logo} width={200} height={80} alt="logo" className="pt-4 block lg:hidden" />
        <h1 className="sm:text-3xl text-xl px-2 text-center text-[#525252] font-bold py-8">
         Please verify your  Mobile number
        </h1>
        <div className="sm:pt-20 pt-12  ">
          <div className="flex justify-center items-center ">
          <button
                type="button"
                className="bg-white border-gradient p-2 lg:w-[360px] sm:w-[310px] w-[220px] h-[48px] rounded-lg font-bold hover:scale-105 transition-custom"
                onClick={() => setMobileVerified(true)}
                disabled={mobileVerified}
              >
                <div className="text-gradient flex justify-center items-center gap-2">
                  {mobileVerified ? (
                    <>
                      Verified <CheckCircleOutlineIcon className="text-green-500" />
                    </>
                  ) : (
                    "Verify"
                  )}
                </div>
              </button>
            </div>
            <button
          className={` bg-custom-effect p-2 mt-10 lg:w-[360px] sm:w-[310px] w-[220px] h-[48px] rounded-lg text-white font-bold hover:scale-105 transition-custom ${
            mobileVerified
              ? "shin"
              : "opacity-50 cursor-not-allowed"
          }`}
          disabled={ !mobileVerified}
        >
          Get Started
        </button>
        </div>
      <div className="sm:pt-44 pt-28 flex justify-center items-center ">
        <p className="text-[#828282] text-xs">
          Already have an account?{" "}
          <span className="text-[#4479CE]">Login</span>
        </p>
      </div>
    </div>
    </div>
   
  );
};

export default OtpEmail;
     

     

