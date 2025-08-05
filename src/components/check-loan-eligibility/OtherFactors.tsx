import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const OtherFactors = () => {


    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Other Factors That Can  <span className='text-gradient'> Affect Your Loan Eligibility</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Some lesser-known details can also impact your loan approval. Here’s what else matters:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'> Family Income:</span> Loans for study in top global destinations (like USA, UK, Canada) are easier to process than for lesser-known countries</p>,
                            <p><span className='font-bold'>Employability:</span> Lenders look at whether your course is likely to help you get a job after graduation.</p>,
                            <p><span className='font-bold'>Financial Behaviour:</span> If your co-applicant has missed EMIs or delayed payments in the past, it can hurt your loan chances.</p>,
                            <p><span className='font-bold'>Collateral Availability:</span> If you can offer property or fixed assets, you may qualify for a higher loan amount or better terms.</p>,
                            <p><span className='font-bold'>Expenses List:</span> Lenders may ask how your loan will be used—tuition fees, accommodation, living expenses, travel, or laptop costs.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Loan Amount Requested</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>Small loans (up to ₹7.5 lakh)</span> are easier to get and may not require collateral.</p>,
                            <p><span className='font-bold'>Higher loans (above ₹20 lakh),</span> especially for overseas study, may need collateral or a strong co-applicant profile.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div >
    );
};

export default OtherFactors;
