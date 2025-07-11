import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const OneTimeCost = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Hidden & One-Time
                <span className='text-gradient'> Expenses to Watch For</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className="md:text-sm text-xs">These are often forgotten but can dent your budget if you’re not ready:</p>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Fight Tickets</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The flight tickets generally occur once a year to get back to the home country, and they cost around from India to Australia and vice versa, ranging from ₹35,000–70,000.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Visa Application Fees</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The visa fee is a one-time and mandatory fee before moving to Australia; the cost of the visa application is AUD 710.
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

export default OneTimeCost