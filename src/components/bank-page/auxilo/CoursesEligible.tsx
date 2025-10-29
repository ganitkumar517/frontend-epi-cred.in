import React from 'react'
import SendIcon from '@mui/icons-material/Send';

export default function CoursesEligible() {
    return (
        <div className='mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Courses Eligible for   <span className='text-gradient'>Auxilo Education Loan</span>
            </h2>

            <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4 pt-6">
                <p className='md:text-base text-sm font-light'>Students applying for the following listed courses are eligible for an education loan by Auxilo :</p>

                <div className="grid grid-cols-1 gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Graduate, Postgraduate & Professional Courses</p>
                    {[
                        "Includes degree/diploma programs from UGC, AICTE, IMC, or government-approved institutions."
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1  gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Technical & Professional Programs</p>
                    {[
                        "Covers specialized fields like engineering, management, law, medicine, and aviation."
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Programs from Premier Institutes</p>
                    {[
                        "Eligible courses from top institutions like IITs, IIMs, and others approved by Auxilo.",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Foreign University Courses in India</p>
                    {[
                        "Covers programs offered by globally recognized universities operating within India.",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-base text-sm font-normal'>Vocational & Executive Courses</p>
                    {[
                        "Includes skill-based training, executive education, and other Auxilo-approved programs.",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <SendIcon className="text-[#660038] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
