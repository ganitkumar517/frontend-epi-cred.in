import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Reasons = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Reasons to Choose EpiCred
                <span className='text-gradient'> for Your Education Loan in Nagpur</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>There are so many education loan options out there that it is easy to feel lost. Every bank and NBFC has its own rules, interest rates, and documentation process. What works well for someone else might not be the right fit for you. Finding a loan that truly matches your needs can take a lot of time and effort. This is where having the right support matters. Choose EpiCred because we make the entire process easier and faster for you. EpiCred is the smart choice when it comes to your education loan because:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            "We provide free personalized loan counselling ",
                            "We have tie-ups with top banks and NBFCs  ",
                            "We will compare multiple lenders to get you the best deal ",
                            "You will get expert documentation help with faster processing ",
                            "The whole process is 100% digital and transparent ",
                            "Our experts understand the needs of Delhi students and offer tailored advice for your education loan journey ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Reasons
