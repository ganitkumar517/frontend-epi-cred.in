import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";


const TipsGet = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Get the
                <span className='text-gradient'> Best Education Loan Interest Rate </span>
            </h2>


            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>You should apply early and compare lenders</p>,
                        <p>Maintain a good CIBIL score (for both student & co-applicant) </p>,
                        <p>You should go with a reputed institution to qualify for lower-risk pricing</p>,
                        <p>Check if floating or fixed interest rates are better for your situation</p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className=' text-justify  md:text-sm text-xs  font-light '>
                At EpiCred, our loan advisors will simplify the process and help you find the best loan options at the lowest possible interest rates, tailored to your course, destination, and financial profile.
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-semibold '>We are official partners with leading banks and NBFCs, which allows us to: </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Provide end-to-end support from selecting the right lender to handling all the paperwork",
                        "Expedite the process with faster approvals and disbursals through our direct lender connections",
                        "Assist with documentation, co-applicant queries, collateral requirements, and everything in between",
                        "Offer personalized, unbiased advice so you make the right choice for your future",
                        "All of this is 100% free of cost"
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>


    )
}

export default TipsGet
