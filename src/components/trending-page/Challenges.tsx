"use client";
import React, {useState} from "react";
import ErrorIcon from "@mui/icons-material/Error";
import ClaimFormDialog from "./ClaimFormDialog";



export default function Challenges() {
   const [isDialogOpenAdvice, setDialogOpenAdvice] = useState(false);
  
    const handleFormCloseAdvice = () => {
      setDialogOpenAdvice(false);
    };


  return (
    <div
      className="lg:pb-16 lg:pt-[50px] py-10 px-3 lg:px-0 "
      style={{
        background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
      }}
    >
      <div className="flex flex-col md:gap-8 gap-4 justify-center items-center">
        <h2
          className="md:text-5xl text-xl font-bold text-center md:h-28 h-auto"
          style={{
            background:
              "linear-gradient(90deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          We understand your challenges...
        </h2>
        <div className="grid grid-cols-2 gap-y-2 lg:gap-x-[200px] gap-x-2 justify-between lg:px-16">
          <p className="flex items-center gap-2">
            <ErrorIcon className="text-primary-300 h-3 w-3 md:h-6 md:w-6" />{" "}
            <span className="lg:text-[26px] md:text-lg text-xs leading-[120%] text-white">
              Confusion over multiple loan options
            </span>
          </p>

          <p className="flex items-center gap-2">
            <ErrorIcon className="text-primary-300 h-3 w-3 md:h-6 md:w-6" />{" "}
            <span className="lg:text-[26px] md:text-lg text-xs leading-[120%] text-white">
              Complex documentation & lengthy processes
            </span>
          </p>
          <p className="flex items-center gap-2">
            <ErrorIcon className="text-primary-300 h-3 w-3 md:h-6 md:w-6" />{" "}
            <span className="lg:text-[26px] md:text-lg text-xs leading-[120%] text-white">
              High interest rates & hidden charges
            </span>
          </p>
          <p className="flex items-center gap-2">
            <ErrorIcon className="text-primary-300 h-3 w-3 md:h-6 md:w-6" />{" "}
            <span className="lg:text-[26px] md:text-lg text-xs leading-[120%] text-white">
              Lack of guidance on loan eligibility
            </span>
          </p>
        </div>
        <p className="text-[#F3ABFF] italic md:text-base lg:text-xl text-[10px] font-light text-center lg:px-20">
          <span className="pr-1">❝ </span>We believe no student should give up
          on their dreams due to financial barriers. We simplify the loan
          process, connect you with trusted lenders, and help you save more.
          Let’s solve these challenges together! <span className="pr-1">❞</span>
        </p>
       
          <button
           onClick={() => setDialogOpenAdvice(true)}
            style={{ boxShadow: "0px 6px 32px 0px rgba(255, 255, 255, 0.40)" }}
            className="relative   mt-6 bg-white  flex h-[50px] max-w-64 px-8 font-bold items-center justify-center rounded-full overflow-hidden text-black hover:text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
          >
            <span className="relative z-10">Get Free Loan Advice</span>
          </button>
          <ClaimFormDialog
                    isShow={isDialogOpenAdvice}
                    onClose={handleFormCloseAdvice}
                    prize={"Free Loan Advice"}
                    leadBySource="new-cta-page"
                    onClickName="Education loan Page free-loan-advice"
                  />
       
      </div>
    </div>
  );
}
