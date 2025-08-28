import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';

const TopMistakes = () => {
    const router = useRouter();
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Top Mistakes to Avoid   <span className='text-gradient'> in Education Loan Repayment </span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Ignoring Moratorium Interest:</strong> If interest accumulates during the moratorium, it will be added to the loan principal. This increases your EMI and total repayment.
                        </p>,
                        <p>
                            <strong>Focusing Only on EMI:</strong> While choosing the lowest EMI seems appealing, it’s essential to consider the total interest paid over the loan term.
                        </p>,
                        <p>
                            <strong>Not Checking EMI Affordability:</strong> Make sure that the EMI amount fits your post-graduation income expectations. Overcommitting can lead to financial strain.
                        </p>,
                        <p>
                            <strong>Not Comparing Loan Terms:</strong> Before settling on a loan, use our student loan repayment calculator to compare options and select the one that offers the best repayment plan for you.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs py-3 '>Smart loan repayment planning can save you a great deal of anxiety and financial distress in the long run. By using our Loan Repayment Calculator, you can easily calculate your monthly EMI and understand the overall cost of financing your education loan. It is not just simple but very effective, too, and it gives you the insights required to make well-informed financial decisions.</p>
                <div className='flex flex-col justify-center items-center mt-6'>
                    <button
                        onClick={() => router.push('/loan-repayment-calculator')}
                        className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    >
                        Launch Calculator
                    </button>
                </div>
            </div>

        </div>
    )
}

export default TopMistakes