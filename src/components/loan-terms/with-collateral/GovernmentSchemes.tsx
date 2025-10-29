import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const GovernmentSchemes = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Government    <span className='text-gradient'>Schemes </span>
            </h2>
            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-[#4479CE]'>Vidya Lakshmi Portal:</strong> Apply to multiple banks via a single window.  </p>,
                    <p><strong className='text-[#4479CE]'>  CSIS (Central Scheme for Interest Subsidy):</strong> Interest subsidy for EWS students during the moratorium period. </p>,
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Loan Coverage –
                <span className='text-gradient'> What’s Included?  </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "Tuition fees ",
                            "Flight tickets ",
                            "Living expenses   ",
                            "Laptop and books ",
                            "Study materials   ",
                            "Visa and admission fees   ",
                            "Health and travel insurance  "
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GovernmentSchemes
