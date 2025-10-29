import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Considerations = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Considerations During the   <span className='text-gradient'>Moratorium Period</span>
            </h2>
            <div className="grid grid-cols-1  gap-4">
                {[
                    <p><strong className='text-[#4479CE]'>Interest Accumulation:</strong>   Interest continues to accrue during the moratorium period, increasing the total loan amount. </p>,
                    <div>
                        <p className='pb-3'><strong className='text-[#4479CE] '> Repayment Options:  </strong> .</p>
                        <div className='flex flex-col gap-3'>
                            <p><strong>→ Simple Interest:</strong> Paying only the interest during the moratorium to prevent compounding.</p>
                            <p> <strong>→ Partial Interest:</strong>  Paying a portion of the interest, with the remainder added to the principal.</p>
                            <p><strong>→ EMI Post-Moratorium:</strong>  Deferring all payments until after the moratorium, leading to higher EMIs</p>
                        </div>
                    </div>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77] mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Considerations
