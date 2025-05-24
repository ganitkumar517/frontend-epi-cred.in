import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TypesEducation = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                Types of Education Loans
                <span className='text-gradient'> Offered by Prodigy Finance</span>
            </h2>
            <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
                Prodigy Finance typically has two options for education loans. They are as follows:
            </p>
            <div className='lg:px-20 md:px-10 px-4'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>Collateral-Free Loans (No Co-signer Required)</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "These loans are exempt from the co-signer or collateral requirement, and therefore, they are available to students who do not have traditional means of finance.",
                            "Available to students from over 120 countries across more than 1,500 schools globally.",
                            "Primarily offered for master’s degree programs in fields such as business, engineering, law, public policy, computer science, and information systems.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <p className='md:text-base text-xs font-bold py-4'>Co-signer Loans (For Indian Residents)</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Prodigy Finance provides Indian residents with an alternative option: loans with a co-signer.",
                            "These loans may have lower initial interest rates (currently from 8.34% variable).",
                            "The co-signer option is available only to individuals residing in India and is intended to provide competitive rates.",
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

export default TypesEducation
