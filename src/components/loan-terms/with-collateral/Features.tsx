import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Features = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Features of an Education Loan   <span className='text-gradient'>with Collateral  </span>
            </h2>
            <div className='grid md:grid-cols-2 gap-5 '>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Maximum loan amount: Up to ₹3 Crores </p>,
                            <p>Interest rates starting from 9.40%  </p>,
                            <p>Lower interest rates than unsecured loans  </p>,
                            <p>Longer repayment period </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <SendIcon className="text-[#0066FF] mt-0.5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "No need for parental income proof (in most cases)  ",
                            "Interest-only EMIs during the course duration (moratorium)  ",
                            "Tax benefits under Section 80E  ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <SendIcon className="text-[#0066FF] mt-0.5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Eligibility    <span className='text-gradient'>Criteria </span>
            </h2>
            <div className='grid md:grid-cols-2 gap-5 '>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>An Indian citizen or an NRI with an Indian passport </p>,
                            <p>Confirmed admission in a recognized foreign institute </p>,
                            <p>Good academic record and test scores (GRE, IELTS, etc.) </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <SendIcon className="text-[#0066FF] mt-0.5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Clear property documents for pledged collateral ",
                            "Decent CIBIL score (for student or co-applicant) ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <SendIcon className="text-[#0066FF] mt-0.5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Features
