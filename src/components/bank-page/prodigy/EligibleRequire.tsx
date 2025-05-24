import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const EligibleRequire = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                Eligibility Requirements for Securing a
                <span className='text-gradient'> Prodigy Finance Education Loan</span>
            </h2>
            <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
                Here are some criteria that an applicant should meet to get an education loan from Prodigy Finance:
            </p>
            <div className='lg:px-20 md:px-10 px-4'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>Co-Applicant (Self-employed)</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "You must be admitted to a university and program supported by Prodigy Finance",
                            "You must be planning to study outside your home country in a supported country (e.g., US, UK, Canada, Australia, Europe)",
                            "You need an official admission letter or offer letter from the university or program you plan to attend",
                            "You must come from a supported country. Prodigy Finance supports students from over 120 countries"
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

export default EligibleRequire
