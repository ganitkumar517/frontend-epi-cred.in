import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyChoose = () => {


    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Why Choose EpiCred’s <span className='text-gradient'> Education Loan Eligibility Checker?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>The EpiCred Education Loan Eligibility Checker stands out with its clear advantages, making it the ideal choice for students seeking education loans. Here’s why:</p>
            <div className='flex flex-col gap-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 '>Wide Range of Lender Options</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>The EpiCred tool goes beyond just one or two options. It evaluates loan possibilities from top Indian banks, reliable NBFCs, and even international financial institutions. This ensures you get the most suitable loan options, maximizing your chances of approval.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 '>Instant, Accurate, and Reliable Results</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>EpiCred’s tool delivers accurate and trustworthy results. We update our system regularly to reflect the latest eligibility criteria and loan terms from lenders. That means you get up-to-date, accurate information every time, helping you make confident decisions.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 '>No Impact on Your Credit Score</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>One of the biggest concerns when checking loan eligibility is the potential affect your credit score. With EpiCred’s tool, you can check your eligibility without worrying about any negative effect on your credit score. It’s a risk-free way to explore your loan options!</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 '>Fast, Hassle-Free Access to Loan Options</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>The EpiCred Education Loan Eligibility Checker offers a simple, easy-to-use interface. In just a few minutes, you can enter your details and get instant results. It’s a fast and efficient process, designed to save you valuable time, so you can focus on what matters—getting the right loan for your education.</p>,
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
    );
};

export default WhyChoose;
