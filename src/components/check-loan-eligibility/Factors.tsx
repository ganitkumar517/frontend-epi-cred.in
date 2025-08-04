import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Factors = () => {


    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Factors Affecting Education   <span className='text-gradient'> Loan Eligibility Criteria</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>When you apply for an education loan, lenders look at several factors to decide if you qualify. These factors also affect how much you can borrow, your interest rate, and loan terms. The EpiCred Education Loan Eligibility Checker uses the same rules to give you fast, accurate results. Here’s what really matters:</p>
            <div className=''>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Your Academic Profile</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'> Course Type:</span> Career-focused courses such as engineering, MBA, and medicine are preferred.</p>,
                            <p><span className='font-bold'>College or University:</span> Admission to a top-ranked or government-approved institution improves your chances.</p>,
                            <p><span className='font-bold'>Marks & Exams:</span> A good academic track record, including entrance exam scores, adds weight to your profile.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Your Financial Background</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>Family Income:</span> Higher income means better repayment capacity and more loan approval.</p>,
                            <p><span className='font-bold'>Credit Score:</span>  A strong credit score from your co-applicant shows good financial habits.</p>,
                            <p><span className='font-bold'>Other EMIs or Debts:</span> If your family is already paying other loans, it can affect the loan limits.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Co-Applicant's Role</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Their income and credit score directly impact the loan amount you qualify for</p>,
                            <p>A stable financial background helps get lower interest rates and longer repayment terms</p>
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

export default Factors;
