import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Reason = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                The reason why is the  <span className='text-gradient'> interest calculator a better choice? </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>An interest calculator is the best choice because it helps in simplifying complicated financial calculations and saves you a lot of time. Also, doing the calculation manually can give you error-prone results. Using an interest calculator not only saves your mind and energy but also helps in comparing the loan options and provides you with the ability to make a smart decision.</p>
            <p className='md:text-sm text-xs font-light '>Additionally, the user-friendly design of Epricred interest calculator makes it accessible to everyone, no matter whether the person has financial expertise or not. Here are some reasons that make it a better choice, including:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Quick results:</strong> You can get instant results without any calculations; it automatically calculates the result with the given value.
                        </p>,
                        <p>
                            <strong>Easy to use:</strong> The interest calculator tool is super easy to use, just enter the basic information like loan amount, course duration, interest rate, and repayment period. After adding these values, you will automatically find the relevant result.
                        </p>,
                        <p>
                            <strong>Accurate and & user-friendly:</strong> The interest calculator tool works on real-time updating and provides accurate results with no delay in the process.
                        </p>,
                        <p>
                            <strong>Various Features:</strong> The interest calculator provides users and students with specialized features like a grace period so they can adjust the value automatically.
                        </p>,
                        <p>
                            <strong>Make your future ready:</strong> You will get an estimated monthly interest rate to pay, so it's easy to plan your future worries and solve them as soon as possible. So, it makes you future ready.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-light '>These are the reasons why an interest calculator saves your time, gives instant, accurate results, and makes you future-ready in terms of repaying the interest rate and loan.</p>
        </div>
    )
}

export default Reason