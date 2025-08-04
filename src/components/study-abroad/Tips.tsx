import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Tips = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Tips to Manage and  <span className='text-gradient'> Reduce Study Abroad Costs </span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Once you’ve estimated your expenses, here are some tips to manage them better:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Apply for scholarships:</strong>  Many universities and governments offer aid to international students
                        </p>,
                        <p>
                            <strong>  Get a part-time job:</strong> Check local regulations for work hours
                        </p>,
                        <p>
                            <strong>Cook more often:</strong> Reduce your food expenses by preparing meals at home
                        </p>,
                        <p>
                            <strong>Use student discounts:</strong> On transport, entertainment, and shopping
                        </p>,
                        <p>
                            <strong> Stay in shared housing:</strong> Split rent and utilities with roommates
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

export default Tips