import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const GovernmentSchemes = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Government schemes supporting loans <span className='text-gradient'>without collateral</span>
            </h2>
            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-[#4479CE]'>Vidya Lakshmi Portal:</strong> It is a government-supported loan option for education with the lowest interest rate. Students can apply to multiple banks to get this scheme. </p>,
                    <p><strong className='text-[#4479CE]'>CSIS Scheme:</strong>  Central Government scheme that offered an interest subsidy for the EWS section with an income of 4.5 lakh. </p>,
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
            <p className='text-justify  md:text-sm text-xs  font-light'>An education loan without collateral typically covers:  </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "University tuition fees  ",
                            "Study material, books, laptop  ",
                            "Living expenses (accommodation, food, transport)  ",
                            "Student visa application and processing fees",
                            "Travel expenses (flight tickets)  ",
                            "Exam fees (like GRE, TOEFL)  ",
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
