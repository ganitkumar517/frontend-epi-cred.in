import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const FactorsAffect = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                What Are Education
                <span className='text-gradient'> Loan Interest Rates?  </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>An education loan interest rate is the cost you pay to borrow money for your studies. It is usually expressed as a percentage of the loan amount per annum. These rates vary based on whether you’re studying in India or abroad, the lender you choose, your profile, and more.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center mt-6 '>
                Factors Affecting Education
                <span className='text-gradient'> Loan Interest Rates  </span>
            </h2>

            <p className='md:text-sm text-xs font-light'>Before jumping into numbers, let’s understand what determines your rate:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Study Destination:</strong> Loans for studying abroad usually have higher rates than domestic loans
                        </p>,
                        <p>

                            <strong>Collateral:  </strong> Secured loans (with property or FD as collateral) often have lower interest rates
                        </p>,
                        <p>

                            <strong>Co-applicant’s Credit Score:</strong> A good credit score leads to better rates.
                        </p>,
                        <p>

                            <strong>Institution Type:  </strong> Loans for top-tier institutes (IITs/IIMs/Top global unis) often attract better terms
                        </p>,
                        <p>

                            <strong>Loan Amount and Tenure:</strong> Higher loan amounts and longer repayment periods may impact the rate
                        </p>,
                        <p>

                            <strong>Government Schemes/Subsidies:</strong> These can reduce your interest burden if you’re eligible
                        </p>,
                        <p>

                            <strong>Service Integration:</strong> Our experts can help you choose the right one based on your profile and goals.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='flex justify-center items-center'>
                <a href='#form'>
                    <button
                        className="shin bg-custom-effect p-2 w-full sm:text-base text-sm sm:w-[600px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    >
                        Get Free Education Loan Consultation
                    </button>
                </a>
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

export default FactorsAffect