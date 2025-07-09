import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';


const Miscellaneous = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Miscellaneous and
                <span className='text-gradient'> Personal Expenses</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Mobile SIM Plans:</strong> £10 – £30/month
                        </p>,
                        <p>
                            <strong>Gym Membership:</strong> £20 – £40/month <span >(many universities offer discounts)</span>
                        </p>,
                        <p>
                            <strong>Social Activities &amp; Entertainment:</strong> £40 – £100/month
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

export default Miscellaneous