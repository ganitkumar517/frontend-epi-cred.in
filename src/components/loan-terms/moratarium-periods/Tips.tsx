import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Tips = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Tips for Managing the   <span className='text-gradient'>Moratorium Period </span>
            </h2>

            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-[#4479CE]'>Start Early Repayments:</strong>   If possible, begin paying interest during the moratorium to reduce the total loan burden. </p>,
                    <p><strong className='text-[#4479CE]'>Understand Loan Terms:</strong>  Clarify the moratorium period and repayment obligations with your lender. </p>,
                    <p><strong className='text-[#4479CE]'>Plan Finances:</strong>  Use this period to budget and prepare for future EMIs.  </p>,
                    <p><strong className='text-[#4479CE]'>Seek Subsidies:</strong> Explore eligibility for schemes like CSIS to reduce interest costs. </p>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
            <p className='md:text-sm text-xs font-light '>Taking a break from EMIs while you’re studying can be a real lifesaver—it gives you the headspace to learn and land that first job without loan payments hanging over you. Just remember, interest still adds up during this “payment holiday,” so it’s smart to keep an eye on how much you’re accumulating and plan your repayments. If anything feels unclear or you need a hand figuring it all out, reach out to an EpiCred advisor—they’ll help you sort out the details and keep your loan journey stress-free. </p>
        </div>
    )
}

export default Tips
