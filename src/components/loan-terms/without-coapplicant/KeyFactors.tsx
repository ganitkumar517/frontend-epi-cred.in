import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const KeyFactors = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div>
            <div className='flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20'>
                <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                    Key Factors for
                    <span className='text-gradient'> No-Cosigner Student Loans</span>
                </h2>
                <div className=''>
                    <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                        <div className="grid grid-cols-1 md:grid-cols-3  gap-4">
                            {[
                                "Strong Academic Profile",
                                "Future Earning Potential",
                                "University or Country Ranking",
                                "Repayment Capacity",
                                "Loan Amount and Tenure",
                                "Partner Lenders or Collateral (if applicable)"
                            ].map((text, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className=' mt-6'>
                    <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 xl:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                        <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-justify md:text-left'>
                            If you’re ever confused or not sure what to do, just ask someone for help. You can always call or text an EpiCred advisor or counselor—they’re there to guide you. EpiCred has helped thousands of students get advice on education loans and studying abroad. Whether you talk to someone directly or just get the information you need, it’s a great place to start your journey.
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

export default KeyFactors
