import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';

const WhyPlanning = () => {
    const router = useRouter();
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Why Planning   <span className='text-gradient'> Repayment Matters? </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>It is really important to plan your loan repayment because of the following reasons:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Delaying repayments or failing to plan may result in increased total interest paid over time
                        </p>,
                        <p>
                            Not knowing how much you owe each month can create uncertainty, making it hard to budget
                        </p>,
                        <p>
                            Defaulting on payments or not paying on time can harm your credit score, affecting your future loan eligibility
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-light '>By using our Loan Repayment Calculator, you can understand your EMIs upfront and plan your finances accordingly.</p>
            <div className='flex flex-col justify-center items-center mt-6'>
                <button
                    onClick={() => router.push('/loan-repayment-calculator')}
                    className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                >
                    Calculate Repayment Now
                </button>
            </div>
        </div>
    )
}

export default WhyPlanning