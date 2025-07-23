import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ReturnSide = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                The Returns  <span className='text-gradient'> Side of ROI</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Now let’s talk about the gains.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Starting Salary:</strong> Higher education generally leads to better starting salaries
                        </p>,
                        <p>
                            <strong>Salary Growth Potential:</strong>  In many fields, salaries rise significantly after 3–5 years
                        </p>,
                        <p>
                            <strong>Career Progression:</strong>  Better roles, international opportunities, and leadership paths
                        </p>,
                        <p>
                            <strong>Geographic Premium:</strong>  Studying in countries like the US, UK, or Canada often results in higher global earning potential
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

export default ReturnSide