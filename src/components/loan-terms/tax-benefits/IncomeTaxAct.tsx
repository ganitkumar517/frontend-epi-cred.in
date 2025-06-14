import React from "react";

const IncomeTaxAct = () => {

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                What is an Education Loan
                <span className="text-gradient"> Without a Co-Applicant?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                An education loan without a co-applicant means the student is solely responsible for the loan and does not need a guarantor or co-signer. These loans are generally offered based on the student’s academic profile, course, university, and future earning potential.
            </p>
            <p className="md:text-sm text-xs  font-light">
                Here are the main differences between Co-Applicant and Without Co-Applicant education loans:
            </p>
            <div className="flex flex-col justfiy-center items-center">
                <button
                    className="shin bg-custom-effect p-2 w-[160px] sm:w-[600px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                >
                    Register
                </button>
            </div>
        </div>
    );
};

export default IncomeTaxAct;