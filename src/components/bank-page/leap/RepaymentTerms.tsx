import React from 'react'

const RepaymentTerms = () => {
  return (
    <div>
                    <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
                    Repayment Terms of 
               <span className='text-gradient'> Leap Finance Education Loans</span> 
             </h2>
             <div className='flex flex-col gap-4 text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
             <p className=''>EpiCred education loan repayment terms generally include the following key points:  </p>
             <p className=''><strong className='font-bold'>Moratorium Period:</strong> You get a moratorium period that is usually course duration plus 6 or 12 months extra after the completion of the course. During this period, you won’t have to pay the principal, but interest may accrue. </p>
             <p className=''><strong className='font-bold'>Repayment:</strong> Once the moratorium period is over, the borrower starts repaying the loan with EMIs. The repayment duration can go as long as 15 years, with flexibility in maintaining monthly installments.</p>
             </div>

    </div>
  )
}

export default RepaymentTerms
