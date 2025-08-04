import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Factors = () => {


    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Factors Influencing Your <span className='text-gradient'> Monthly EMI Payments</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Your study loan EMI depends on a few key things. Knowing what they are helps you make smarter choices and avoid paying more than you should.</p>
            <div className='flex flex-col gap-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Loan Amount</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>This is the total money you borrow. A higher loan amount means a higher EMI. If you can manage some costs yourself, like living expenses or part of the tuition, you can reduce the loan amount and make monthly payments easier.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Interest Rate</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>This is what the bank charges for lending you money. A higher interest rate increases your EMI. Always compare rates from different lenders before choosing one. Even a small difference can cost you a lot over time.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Loan Tenure</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>This is how long you’ll take to repay the loan. A longer tenure means lower EMIs, but you’ll pay more in total interest. A shorter tenure increases EMI but reduces overall cost. Choose what fits your budget best.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Repayment Type</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Some loans let you start repayment after your course ends, while others require you to pay interest during the study period. The repayment plan you choose can change your EMI size and when you start paying it.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Type of Interest</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Fixed interest rates keep your EMI the same every month. Floating rates can go up or down based on market changes. Fixed gives stability, while floating might help you save if rates drop later.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Credit Score</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>A high credit score means you're more trustworthy in the eyes of the lender. It can help you get a lower interest rate, which brings down your EMI. If your score is low, consider adding a co-applicant with better credit.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Co-applicant’s Profile</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>The bank also checks your co-applicant’s income and credit history. If they have a strong financial background, it improves your chances of approval and better loan terms—including lower EMI.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Lender Policies</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Every bank or NBFC has its own rules. Some may offer flexible EMIs, lower processing fees, or better repayment options. It’s a good idea to compare different lenders before applying.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#DA00FF]'>Margin Money</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>This is the portion of the education cost you pay upfront. The more you contribute, the less you need to borrow. A smaller loan amount means a smaller EMI, so margin money directly helps lower your monthly payments.</p>,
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

export default Factors;
