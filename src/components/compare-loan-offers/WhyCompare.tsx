import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import WhatLook from './WhatLook';

const WhyCompare = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className='flex flex-col gap-6  mt-6'>
            <p className='md:text-sm text-xs font-light '>The aspiration to higher studies, either in India or overseas, is a dream of many; however, funding such studies has always been a problem. Education loans have made it easier to access top universities. However, the extensive differences in interest rates, repayment periods, and hidden expenses can greatly affect the overall cost in the long run. </p>
            <p className='md:text-sm text-xs font-light '>This is why it’s not enough to just get a loan. It is important to compare education loan offers carefully. Making the right choice can save you money and give you financial flexibility as you begin a new phase in your academic journey.</p>

            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Why Should You  <span className='text-gradient'> Compare Education Loan Offers?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Not all education loans are created equal. Here's why comparing them is beneficial: </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Loan Amount:</strong> This is the maximum money you can borrow. Ensure it covers tuition, living expenses, travel, and other costs.
                        </p>,
                        <p>
                            <strong>Interest Rate:</strong> Even a 0.5% difference can lead to thousands saved or lost over your repayment period. Compare carefully!
                        </p>,
                        <p>
                            <strong>Processing Fees:</strong> This is a one-time fee charged for loan approval. Lower fees reduce your upfront costs.
                        </p>,
                        <p>
                            <strong>Processing Time:</strong> How quickly the bank disburses the loan. Shorter processing time means faster access to funds for fee payment and visa procedures.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-light '>All in all, it is always best to compare different education loan options because this is something related to your future.</p>
            <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                <p className='md:text-sm text-xs font-light  max-w-full  w-full text-center md:text-left'>
                    Want to skip the research and see all your options in one place?  Compare education loan offers from top banks and NBFCs
                </p>

                <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient text-xs md:text-sm'

                    >
                        Compare Now
                    </p>
                </button>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
            <WhatLook />
        </div>
    )
}

export default WhyCompare