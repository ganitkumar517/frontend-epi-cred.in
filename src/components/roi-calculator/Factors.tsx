import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Factors = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Factors That <span className='text-gradient'> Affect ROI</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Now let’s talk about the gains.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>University Ranking & Reputation:</strong> Top schools often translate to better placements.
                        </p>,
                        <p>
                            <strong>  Academic Performance:</strong> Merit impacts scholarships, internships, and job offers.
                        </p>,
                        <p>
                            <strong>Work Experience:</strong> Prior and post-study experience really affects earning potential.
                        </p>,
                        <p>
                            <strong>Tax Benefits and Repayment Schemes:</strong> Student-friendly loan terms and tax deductions can improve ROI.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Factors