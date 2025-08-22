import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import { useRouter } from 'next/navigation';


const WhatLoan = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const router = useRouter()

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className='flex flex-col gap-6  mt-6'>
            <p className='md:text-sm text-xs font-light '>So, student loans are actually vital to a lot of students continuing with their education, but the repayment can appear daunting. Whether you’re studying in India or abroad, understanding how to calculate loan repayment amount is crucial to managing your finances effectively. This is where our Loan Repayment Calculator comes in handy. </p>
            <p className='md:text-sm text-xs font-light '>Let's discuss why you need to budget your loan repayment, discuss some key issues, and show you how our student loan repayment calculator can help you make better money choices. </p>
            <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-10 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                <p className='md:text-sm text-xs font-light  max-w-full  w-full text-center md:text-left'>
                    Use our free Loan Repayment Calculator to estimate your EMI now
                </p>

                <button onClick={() => router.push("/loan-repayment-calculator")} className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient text-xs md:text-sm whitespace-nowrap'

                    >
                        Calculate Now
                    </p>
                </button>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                What is <span className='text-gradient'> Education Loan Repayment?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>In simple words, education loan repayment refers to the process of paying back the loan amount you borrowed to finance your education. It includes the EMIs you need to pay, along with the interest on the loan. </p>
            <p className='md:text-sm text-xs font-light '>When you choose an education loan, you need to understand when and how you will start repaying it since this can make a huge difference in your financial stability in the long term. Education loans generally carry a moratorium period, during which time you can defer payment. This period usually lasts until you complete your studies or secure a job. After this, the regular repayment begins.</p>

            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
            />
        </div>
    )
}

export default WhatLoan