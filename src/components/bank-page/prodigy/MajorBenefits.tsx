import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MajorBenefits = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                Major Benefits of Taking an
                <span className='text-gradient'> Education Loan from Prodigy Finance</span>
            </h2>
            <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
                The major benefits of taking an education loan from Prodigy Finance are:
            </p>
            <div className='lg:px-20 md:px-10 px-4'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Option of no collateral or co-signer so that you can easily get funding for your higher education",
                            "Flexible loan amounts and coverage will help you cover 100% of your fees and living expenses",
                            "Transparent terms with no hidden fees that mean what you see is what you get",
                            "Benefit from over 17 years of experience in helping students succeed."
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

export default MajorBenefits
