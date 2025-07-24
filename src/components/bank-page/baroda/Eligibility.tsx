import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Eligbility = () => {
    return (
        <div className='lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Eligibility Requirements for Securing a
                <span className='text-gradient'> Bank of Baroda Education Loan</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light py-6'>
                If you wish to pursue studies in India or abroad, then you need to fulfill these requirements to become eligible for Bank of Baroda education loan:
            </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>Baroda Gyan Education Loan</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Student of Indian National.",
                            "Non-resident Indian (NRl), Person of India Origin (PlO) / Overseas citizen of India (OCl), and overseas students born of Indian parents abroad (overseas citizenship by birth, when parents were on deputation with Foreign Government/Government agencies or international /Regional agencies, etc. and now pursuing higher studies in India after repatriation of their parents) an should have obtained confirmed admission for a higher education Course in India alone.. offered for master’s degree programs in fields such as business, engineering, law, public policy, computer science, and information systems.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start justify-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] " />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <p className='md:text-base text-xs font-bold py-4'>Baroda Scholar</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Should be an Indian national.",
                            "Secured admission to professional/technical courses abroad through entrance test/merit-based selection process.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start justify-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] " />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Eligbility
