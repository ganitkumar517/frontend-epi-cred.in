import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Reasons = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Reasons to Choose EpiCred
                <span className='text-gradient'> for Your Education Loan in Ahmedabad</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Ahmedabad has no shortage of education loan providers, but that is exactly what can make things tricky. Each bank or NBFC has its own terms such as varying interest rates, repayment periods, document requirements, and eligibility conditions. Your friend's situation may not suit you in the least. That is why securing a loan that actually works for your course, your time, and your economic convenience is so extremely crucial. That is where seeking the right advice actually comes into play. Instead of going from one bank to another or getting lost in paperwork, you can let EpiCred step in and simplify the entire process. You should choose EpiCred because:</p>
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
