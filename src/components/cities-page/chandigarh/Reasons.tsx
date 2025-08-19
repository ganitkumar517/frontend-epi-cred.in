import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Reasons = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Reasons to Choose EpiCred
                <span className='text-gradient'> for Your Education Loan in Chandigarh</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Chandigarh offers plenty of education loan options, but that is also what makes things tricky. Each bank and NBFC has its own interest rates, rules, and paperwork requirements. What works for someone else may not work for your course, budget, or timelines. So, it is important to find a loan that actually matches your needs and not someone else’s. This is where the right guidance can save you a lot of time and stress. EpiCred can help because:</p>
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
