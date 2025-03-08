import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import ClaimFormDialog from "./ClaimFormDialog";


// Lazy import for CheckCircleIcon and Image
const CheckCircleIcon = dynamic(() => import('@mui/icons-material/CheckCircle'));
const Image = dynamic(() => import('next/image'));

// Sample bank data
const bankData = [
    {
        name: 'Bank 1',
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/tjismsq2vlzgshhstzbx.svg',
        loanAmount: '100% Coverage',
        interestRate: '10.25% - 12%',
    },
    {
        name: 'Bank 2',
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/nvfwgx14o7qfxdcxtnye.svg',
        loanAmount: '100% Coverage',
        interestRate: '10% - 13%',
    },
    {
        name: 'Bank 3',
        image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/bank-logo/hczrrfxcgmcslmuxgwt4.svg',
        loanAmount: '100% Coverage',
        interestRate: '10% - 13%',
    },
];

export default function Lenders() {
    const [isDialogOpenAdvice, setDialogOpenAdvice] = useState(false);

    const handleFormCloseAdvice = () => {
        setDialogOpenAdvice(false);
    };
    return (
        <div className="bg-[#EBEDF0] lg:py-16 py-10 px-4 sm:px-8 lg:px-20 flex flex-col gap-6 lg:gap-16">
            {/* Header Section */}
            <div className="text-[28px] sm:text-[40px] leading-[120%] font-bold text-center">
                15+ Trusted <span className="text-gradient">Lenders</span>
            </div>
            <div className="text-xl sm:text-[32px] leading-[120%] text-secondary-100 font-bold md:text-center text-start">
                5-Min Loan Eligibility Check - <span className="text-gradient block md:inline">No Document Sharing Required!</span>
            </div>

            {/* Content Section */}
            <div className="flex flex-col lg:flex-row justify-between gap-8">
                {/* Left Section */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-base sm:text-xl font-bold text-[#262626]">Find out your eligibility based on:</h3>
                    <div className="flex items-start text-xs md:text-base gap-2">
                        <CheckCircleIcon className="text-success-300 h-4 w-4 md:w-5 md:h-5" />
                        <p>Academic profile and future goals</p>
                    </div>
                    <div className="flex items-start text-xs md:text-base gap-2">
                        <CheckCircleIcon className="text-success-300 h-4 w-4 md:w-5 md:h-5" />
                        <p>Financial background & requirements</p>
                    </div>
                    <div className="flex items-start text-xs md:text-base gap-2">
                        <CheckCircleIcon className="text-success-300 h-4 w-4 md:w-5 md:h-5" />
                        <p>Confirmation of co-applicant & collateral</p>
                    </div>
                    <button
                        className="hidden relative opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto mt-8  lg:flex h-[50px] max-w-64 px-8 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
                        before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
                        hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
                        style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                        onClick={() => setDialogOpenAdvice(true)}
                    >
                        <span className="relative z-10">Get Free Loan Advice </span>
                    </button>
                </div>

                {/* Right Section */}
                <div className="overflow-x-auto">
                    <table className="w-full border-spacing-y-2 border-separate md:text-base text-xs text-left">
                        <thead>
                            <tr className="bg-gradient-to-b from-[#390342] to-[#021339] text-white rounded-lg">
                                <th className="px-2 sm:px-6 py-4 font-bold rounded-l-lg">Bank Name</th>
                                <th className="px-2 sm:px-6 py-4 font-bold">Loan Amount</th>
                                <th className="px-2 sm:px-6 py-4 font-bold rounded-r-lg">Interest Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bankData.map((bank, index) => (
                                <tr
                                    key={index}
                                    className="border-b hover:bg-gray-50 bg-white rounded-2xl"
                                >
                                    <td className="px-2 sm:px-6 py-4 rounded-l-lg">
                                        <div className="flex items-center gap-2">
                                            <Image src={bank.image} priority alt={bank.name} width={120} height={42} className='md:w-[120px] md:h-[42px] h-[28px] w-[80px]' />
                                        </div>
                                    </td>
                                    <td className="px-2 sm:px-6 py-4">{bank.loanAmount}</td>
                                    <td className="px-2 sm:px-6 py-4 rounded-r-lg">{bank.interestRate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <button
                style={{
                    background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
                }}
                onClick={() => setDialogOpenAdvice(true)}
                className="mx-auto lg:hidden relative opacity-100 lg:opacity-0 md:mt-6 flex h-[50px] max-w-64 px-8 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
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
            {/* Footer Section */}
            <p className="text-secondary-200 text-[8px] lg:text-sm text-center">
                **Strict data privacy policy: Your personal information remains confidential. Share your documents only
                with the lenders of your choice.
            </p>
        </div>
    );
}
