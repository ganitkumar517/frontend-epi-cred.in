import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Types = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Types of   <span className='text-gradient'> Repayment Options </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>EMI after Moratorium:</strong> Most lenders allow you to start repaying after the moratorium period ends. This is the most common repayment structure.
                        </p>,
                        <p>
                            <strong>Partial Interest During Moratorium:</strong>  Some banks or NBFCs let you pay only the interest during the moratorium period. This can reduce your financial burden during your study years.
                        </p>,
                        <p>
                            <strong>Full Interest During Moratorium:</strong>  Some lenders charge full interest during the moratorium. This can accumulate and increase your loan amount significantly.
                        </p>,
                        <p>
                            <strong>Step-up Repayment Plans:</strong>  With this option, your EMIs gradually increase after a few years, which can be helpful once you’ve secured a stable job.
                        </p>,
                        <p>
                            <strong>Bullet Payments (for some NBFCs): This option allows you to pay the entire interest amount during the moratorium period and the principal after your studies.</strong> Bullet Payments (for some NBFCs): This option allows you to pay the entire interest amount during the moratorium period and the principal after your studies.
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

export default Types