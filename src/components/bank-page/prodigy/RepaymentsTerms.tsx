import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                Repayment Terms of
                <span className='text-gradient'> Prodigy Finance Education Loans</span>
            </h2>
            <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
                Prodigy Finance’s repayment terms for their education loans are designed to be flexible and borrower friendly. Here are the key details:
            </p>
            <div className='lg:px-20 md:px-10 px-4'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Repayment Period:</strong>  Up to 20 years for most education loans</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <p className='md:text-base text-xs font-bold py-4'>Co-Applicant (Self-employed)</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Full-time students:</strong>   Once they complete their course, they get a 6-month grace period when they don't need to make any payments</p>,
                            <p><strong>Part-time students:</strong>   Part-time students receive 3 months from the date of the final payment without having to pay</p>,
                            <p><strong>Interest during grace:</strong>   Interest continues to accrue during this period, and it is added to the principal unless paid earlier</p>,
                            <p><strong>Note: A grace period of 6 months is only for the students who apply for no co-signer loans. In the case of co-signer loans, it will be a USD 100 monthly payment (30 months)</strong>  </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Prepayment:</strong>There are no penalties or charges for prepayment of your education loan. If you have funds, you can simply clear your education loan early.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default RepaymentTerms
