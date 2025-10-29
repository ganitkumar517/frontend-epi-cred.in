import React from 'react';
import ToolService from '../avanse/ToolService';
import SendIcon from '@mui/icons-material/Send';

const CalculateEmi = () => {
    return (
        <div className="lg:px-20 md:px-10 px-4 mt-12  text-gray-800">
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Calculate your EMI with <span className='text-gradient'>Auxilo Loan Calculator</span>
            </h2>
            <p className="md:text-sm text-xs font-light my-6">
                Calculating the estimated monthly EMI payments before applying for an education loan helps students stay prepared. With a clear understanding of the loan repayment amounts students can budget accordingly.
            </p>
            <p className='md:text-sm text-xs font-light my-6'>
                The education loan EMI Calculator on EpiCred will help you understand your finances better. With this easy to use tool you can get an estimated monthly EMI amount within a matter of a few seconds. All you need to do is fill in the different fields given in the calculator- loan amount, interest rate, and number of months.
            </p>

            <p className="mb-6 md:text-sm text-xs font-light mt-4">
                If you want to manually calculate your EMI you can use the following formula:
                <br />
                <strong className="inline-block mr-2 mt-2 py-2">EMI = [P × r × (1 + r)n] / [(1 + r)n - 1] </strong>
                <br />
                <p className='inline-block py-3'>The terms used as are as followed: </p>
                <br />
                <strong className='inline-block py-3'>P = Principal loan amount </strong>
                <br />
                <strong className='inline-block py-3'>r = Interest rate (annual interest rate divided by 12)</strong>
                <br />
                <strong className='inline-block py-3'>n = Number of months for repayment  </strong>
            </p>

            <p className="mb-4 md:text-sm text-xs font-light">
                Let’s say that you want to borrow an amount of ₹ 2,000,000 at the rate of 10% per annum for 15 years. Your Monthly Education Loan EMI comes out to an approximate of ₹21,492. You have to pay a processing fee of ₹40,000 excluding GST. Total interest paid over the duration of 180 months would equal to ₹18,68,560.
            </p>

            <ToolService />
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-12'>
                <span className='text-gradient'>Auxilo Education Loan </span>  Repayment Terms
            </h2>
            <p className="md:text-sm text-xs font-light my-6">
                Read here to know about Auxilo Finserv’s Education Loan Repayment policy:
            </p>
            <div className="grid grid-cols-1  gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                <p className='md:text-base text-sm font-normal'>Repayment Tenure</p>
                {[
                    "Auxilo offers a repayment tenure of up to 12 years. Students choosing a shorter repayment ternure can save thousands on interest throughout the years. Although their monthly EMI payments are typically higher. Students with a longer repayment tenure can benefit from a lower monthly EMI while also managing other bills. Though a longer repayment tenure means a higher interest rate.",
                    "Auxilo also offers students a grace period of 6-12 months after they graduate. During this period students can get settled into their careers.",
                ].map((text, index) => (
                    <div key={index} className="flex items-start gap-4 font-light">
                        <SendIcon className="text-[#660038] w-4 h-4 mt-0.5" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalculateEmi;
