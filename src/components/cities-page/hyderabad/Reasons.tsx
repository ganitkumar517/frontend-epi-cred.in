import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Reasons = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Reasons to Choose EpiCred
                <span className='text-gradient'> for Your Education Loan in Hyderabad</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>There are so many education loan options out there in Hyderabad that it is easy to get confused. Every bank or NBFC has different rules, interest rates, and document requirements. What works for one student might not work for you. Finding a loan that truly fits your needs can take time and effort. This is where the right support can make a big difference. Choose EpiCred for help because: </p>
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
