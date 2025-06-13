import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const EducationLoan = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                What is an Education loan     <span className='text-gradient'>without collateral?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>An education loan without collateral or an unsecured education loan is the same as a normal education loan, but without any need to pledge an asset or any security. It’s ideal for students who don’t own property or assets. Approval is primarily based on: </p>
            <div className="grid grid-cols-1  gap-6">
                {[
                    "Admission offers from a top-ranked international university.",
                    "Employability & ROI of the course. ",
                    "Academic performance.",
                    "Co-applicant’s income stability and credit score."
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4">
                        <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EducationLoan;
