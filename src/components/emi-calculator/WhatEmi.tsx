import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhatEmi = () => {

    return (
        <div className='flex flex-col gap-6  mt-6'>
            <p className='md:text-sm text-xs font-light'>Thinking about applying for an education loan? It’s important to know how much you’ll pay each month. The EpiCred Education Loan EMI Calculator helps you estimate your monthly EMI in seconds. You can adjust for moratorium periods and see how prepayments can reduce your loan burden. This simple tool makes planning your loan easier and helps you borrow smarter. </p>
            <p className='md:text-sm text-xs font-light'>Keep reading to learn more about how the EpiCred EMI Calculator works, how it can help you save on interest, and why it’s the best tool for students and parents alike. Whether you’re planning for undergraduate or postgraduate studies, understanding your loan repayment is crucial for managing your finances effectively.</p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center lg:mt-6 md:mt-3'>
                What is an Education <span className='text-gradient'>Loan EMI Calculator?</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>An education loan EMI calculator helps you figure out how much you’ll pay each month for your loan. By entering details like the loan amount, interest rate, and repayment period, you can quickly see your monthly EMI. This helps you understand the financial commitment before you borrow. </p>
            <p className='md:text-sm text-xs font-light'>Using the calculator also helps students and their families plan their budget better. It gives a clear idea of monthly payments, making it easier to manage finances. Some calculators even show a breakdown of your EMI into principal and interest, which is useful for long-term planning. </p>
            <p className='md:text-sm text-xs font-light'>In short, an education loan EMI calculator is a must-have tool for anyone thinking about borrowing. It helps you estimate your repayments, make informed choices, and plan your finances throughout the loan.</p>
        </div>
    )
}

export default WhatEmi