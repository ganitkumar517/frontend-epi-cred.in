import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BankLogo from './bank-loan-comparison/BankLogo';

const KeyParameters = () => {


    return (
        <div className='flex flex-col gap-6 '>
            <p className='md:text-sm text-xs font-light '>For a student who is going for higher studies, financing is a very important and quite complex task. The reason is that there are plenty of options available in the market from banks and many NBFCs. Whether you're planning to study in India or abroad, choosing the right education loan can significantly impact your financial future. This is why we built this education loan bank comparison tool, which will help you and your parents evaluate some of the main parameters of different banks and NBFCs. You can compare multiple banks and NBFCs at once. So, instead of going to different banking websites, you can now get all the necessary information in one place, sorted, in brief, and as per your individual needs.</p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Key Parameters  <span className='text-gradient'> We Compare</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Education loans are not uniform in their characteristics. Though most financial institutions provide financial assistance for pursuing higher studies, the various terms and conditions can significantly affect one's eligibility, the burden of repayment, and the choice to study at a desired institution. </p>
            <p className='md:text-sm text-xs font-light '>To help you make an informed decision, we break down and compare the most important loan parameters across multiple banks. From income requirements and loan limits to interest rates and course eligibility, these factors determine not just how much you can borrow, but how easily and affordably you can repay it. We compare the following key aspects:</p>
            <div className=''>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Income Criteria</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>What it means:</span> The minimum monthly or annual income required by the co-applicant (usually a parent or guardian) to qualify for the loan.</p>,
                            <p><span className='font-bold'>Why it matters:</span> Income eligibility often decides whether your application will be accepted. Banks want to make sure that the borrower has the capacity to repay the loan, especially during the moratorium period. If you choose a bank that also aligns with your family’s financial profile, there will be a higher probability that your education loan application will be accepted.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Quantum of Finance</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>What it means:</span> The maximum amount a bank is willing to lend for your education.</p>,
                            <p><span className='font-bold'>Why it matters:</span> You really want a bank that can cover your entire cost of education. When we talk about the entire cost, this should include tuition, travel, living expenses, and insurance. Some banks cap the loan amount for studies abroad or require higher collateral for larger amounts.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Funding and Margin</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>What it means:</span> The percentage of your total education cost that the bank will finance and the portion you must contribute yourself (margin).</p>,
                            <p><span className='font-bold'>Why it matters:</span> If a bank is to finance 90% of the total amount, it is your responsibility to arrange the remaining 10%. Thin margins reduce your financial burden and render the loan within the reach of students. On the other hand, if the margin is on the higher end, you can save a lot on interest as the amount taken for your education loan would be lower.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Rate of Interest</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>What it means:</span> The annual interest rate charged by the bank on your loan amount.</p>,
                            <p><span className='font-bold'>Why it matters:</span> Even a 1% difference in the interest rate can lead to a huge variation in the total amount you repay over the years. There are some public banks that provide education loans at reduced interest rates for female students or students attending top-tier universities. So, this factor is very essential to check when you are looking for education loans. </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Study Level and Eligible Courses</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><span className='font-bold'>What it means:</span> The level of program (undergraduate, postgraduate, diploma) and the courses that are supported by an education loan.</p>,
                            <p><span className='font-bold'>Why it matters:</span> So, not all education loans are the same. They come under different schemes and can vary on specific levels of study and courses as well. For example, some education loan schemes only fund technical courses or business courses. If you already know this aspect, it will help you to narrow down your search.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <BankLogo />
        </div>
    );
};

export default KeyParameters;
