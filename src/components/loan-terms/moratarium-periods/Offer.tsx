import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Offer = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                What is the Central Sector Interest Subsidy Scheme (CSIS) & how is it beneficial <span className='text-gradient'>during the Moratorium period?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>This is quite interesting, if you know this, under the CSIS, students from economically weaker sections are eligible for interest subsidy during the moratorium period for loans taken under the Indian Banks Association (IBA) Model Education Loan Scheme. Students from the EWS category can benefit from this scheme. </p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Moratorium Period offered by  <span className='text-gradient'>Different Lenders in India </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>The moratorium period for education loans differs from lender to lender, types of lenders offered vary. </p>

            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-[#4479CE]'>Public Sector Banks:</strong>  The period is mostly course duration plus six months; students don't have to repay any type of payment. </p>,
                    <p><strong className='text-[#4479CE]'>Private Sector Banks:</strong>  The period in private banks is plus twelve months, but students are required to pay interest during the moratorium period.</p>,
                    <p><strong className='text-[#4479CE]'> NBFCs:</strong> It is like a private bank, plus twelve months, but students or co-applicants must pay simple interest or partial interest, depending on the lender. </p>,
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Offer
