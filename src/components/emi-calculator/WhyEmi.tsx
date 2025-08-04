import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';


const WhyEmi = () => {
    const router = useRouter();

    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Why use EpiCred’s Education  <span className='text-gradient'> Loan EMI Calculator?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>The EpiCred Education Loan EMI Calculator is a must-have tool for students and families who want to figure out how much they’ll pay each month on their education loan. It’s quick and simple—just enter your loan amount, interest rate, and repayment period, and you’ll get an instant estimate of your monthly EMI. No more guessing or complex math. </p>
            <p className='md:text-sm text-xs font-light '>With the EpiCred calculator, you don’t just get the total EMI. The EMI Calculator is a must-have tool for students and families who want to figure out how much they’ll pay each month on their education loan. It’s quick and simple—just enter your loan amount, interest rate, and repayment period, and you’ll get an instant estimate of your monthly EMI. No more guessing or complex math.t also shows you how much of your payment goes toward the principal and interest each month. This helps you see where your money’s going and plan better. Plus, you’ll always know how much you’ve paid off and how much you still owe.</p>
            <p className='md:text-base text-sm font-bold text-[#02347D]'>Here are some benefits of EpiCred’s EMI loan calculator:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Instant Result:</strong> Get your EMI estimate in seconds. No waiting around or complicated calculations.
                        </p>,
                        <p>
                            <strong>Accurate & Up to Date:</strong> EpiCred uses the latest rates to give you the most accurate estimates.
                        </p>,
                        <p>
                            <strong>Customizable:</strong> You can easily factor in things like moratorium periods, how your loan is disbursed, and processing fees. Plus, you can choose different EMI options based on your needs.
                        </p>,
                        <p>
                            <strong>Simple to Use: </strong> The calculator is super easy to navigate, so anyone can use it, whether you’re a student, parent, or co-applicant.
                        </p>,
                        <p>
                            <strong>Totally Free:</strong> You can access everything without paying a penny. No hidden fees or surprises.
                        </p>,
                        <p>
                            <strong>Detailed Loan Breakdown:</strong> View and download a full loan repayment schedule, so you know exactly what to expect.
                        </p>,
                        <p>
                            <strong>Visual Help:</strong> Get a visual graph of your repayment schedule, which helps make understanding your payments easier.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>

            </div>
            <div className='flex flex-col justify-center items-center mt-6'>
                <button
                    onClick={() => router.push('/education-loan-emi-calculator')}
                    className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                >
                    Real-Time Results with Zero Paperwork
                </button>
            </div>
        </div>
    )
}

export default WhyEmi