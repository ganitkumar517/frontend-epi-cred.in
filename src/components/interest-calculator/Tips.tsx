import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Tips = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Tips to Manage Your   <span className='text-gradient'> Education Interest Effectively  </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Choosing a suitable loan tenure:</strong> Without doing the calculation and negotiation, don’t conclude. Picking the right loan tenure makes your financial journey easy.
                        </p>,
                        <p>
                            <strong>Good Credit Score:</strong>  Banks like to give loans to those who have a higher credit score. This makes your image as a credible and reliable person, which gives you further benefits.
                        </p>,
                        <p>
                            <strong>Timely Payments:</strong>  Pay your interest on time so it will reduce your extra burden and other charges.
                        </p>,
                        <p>
                            <strong>Check and Pay:</strong> Don't wait for the last date, prepay payments. Track your loan and manage the interest payments on a timely basis.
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