import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const EligibiityCriteria = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                What are the eligibility criteria for an education loan without  <span className='text-gradient'>without collateral?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>To apply for an education loan without collateral</p>
            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-blue-400'>Citizenship:</strong> The student must be an Indian citizen, regardless of whether applying for a domestic or abroad education loan. An admission offers from a recognized university or institution abroad or a domestic institution.</p>,
                    <p><strong className='text-blue-400'>Co-applicant:</strong> Lenders like SBI bank education loan or any bank and private lender may require a financial co-applicant (Guardian/ Sponsor/ Parent) with a stable income and good credit history.  </p>,
                    <p><strong className='text-blue-400'>Academic Course:</strong> In some MBA programs abroad, it is required to have a minimum of 2 years of work experience, but in domestic education loans, do not require any prior work experience.  </p>,
                    <p><strong className='text-blue-400'>Test Score:</strong> If you are planning to get an education loan abroad, then you must have good, standardized test scores, such as IELTS, TOEFL, GRE, or GMAT. </p>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EligibiityCriteria
