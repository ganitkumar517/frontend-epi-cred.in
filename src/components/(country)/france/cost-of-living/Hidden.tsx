import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Hidden = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Hidden or
                <span className='text-gradient'> One-Time Costs</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <h3 className='md:text-base text-sm py-3 font-semibold'>Fight Tickets</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The flight expenses generally occur once a year during the semester off. The cost of a flight from New Delhi to Paris starts at INR 20,920. The flight ticket expenses depend on the student's lifestyle and preferences, how frequently the student travels, and uses flights will maximize the cost of living in France.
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
                            It's a mandatory fee before moving to France, the cost for the visa application is approx. EUR 50 (INR 4,572) for Indian students.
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

export default Hidden