import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Benefits = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Benefits of using <span className='text-gradient'> Currency Converter </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Instant Results:</strong> Get your currency conversion estimates in seconds. No waiting around or complicated calculations.
                        </p>,
                        <p>
                            <strong>Accurate & based on real data:</strong> EpiCred uses the latest currency rates to give you the most accurate estimates.
                        </p>,
                        <p>
                            <strong>Avoid Surprise costs:</strong> This tool helps you to understand how much money it requires and what the difference is in the value of your currency from your destination.
                        </p>,
                        <p>
                            <strong>Customized & User-friendly:</strong> You can easily factor in things like moratorium periods, how your loan is disbursed, and processing fees. Plus, you can choose different EMI options based on your needs.
                        </p>,
                        <p>
                            <strong>Easy to Use:</strong> The converter is super easy to use, so anyone can use it, whether you’re a student, parent, or co-applicant.
                        </p>,
                        <p>
                            <strong>Free of cost:</strong>  You can access everything without paying a penny. No hidden fees or surprises.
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

export default Benefits