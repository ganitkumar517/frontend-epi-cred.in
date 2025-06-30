import React from 'react'
import { useRouter } from 'next/navigation'

const HowToCalculate = () => {
    const router = useRouter();
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                How to Calculate EMI  <span className='text-gradient'> for an Education Loan?</span>
            </h2>
            <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                    Want to know how much you will pay each month for your New Zealand education loan? No worries, we are here to help. Just use our simple Education Loan EMI Calculator to get a clear estimate of your monthly payments. Whether you are planning your budget or just curious about the numbers, our calculator gives you quick and reliable results.
                </p>

                <button onClick={() => {
                    router.push('/education-loan-emi-calculator')
                }} className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient '

                    >
                        EMI Calculator
                    </p>
                </button>
            </div>
        </div>
    )
}

export default HowToCalculate
