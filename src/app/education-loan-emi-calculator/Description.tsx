'use client'
import ClaimFormDialog from '@/components/explore-more/ClaimFormDialog'
import React, { useState } from 'react'

export default function Description() {
    const [formDialogOpen, setFormDialogOpen] = useState<boolean>(false);
    const handleFormClose = () => {
        setFormDialogOpen(false)
    }
    return (
        <div className='lg:px-20 px-4 pt-20'>
            <div className='text-base py-8 flex flex-col gap-4'>
                <h5 className='text-xl text-center font-bold'>Why Use EpiCred's Education Loan EMI Calculator?</h5>
                <p>Understanding your monthly payments is crucial for effective financial planning. Here's how our Education Loan EMI Calculator can assist you:</p>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Get Instant and Accurate Results</li>
                    </ul>
                    <p>Our calculator provides your EMI estimates in seconds. No more waiting or complicated calculations!</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Reliable and Up-to-Date Calculations</li>
                    </ul>
                    <p>We use the latest interest rates and loan terms to ensure your EMI estimates are precise and trustworthy.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>User-Friendly Interface</li>
                    </ul>
                    <p>Designed for everyone, our calculator is simple to navigate. Enter your details easily and receive clear, understandable results.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Completely Free to Use</li>
                    </ul>
                    <p>Access our Education Loan EMI Calculator without any hidden charges or fees. It's 100% free!</p>
                </div>
            </div>
            <div className='text-base py-8 flex flex-col gap-4'>
                <h5 className='text-xl text-center font-bold'>How to Use the Education Loan EMI Calculator?</h5>
                <p>Using our Education Loan EMI Calculator is easy! Follow these simple steps to calculate your EMI:</p>
                <div>
                    <p className='text-[#01378D] font-bold'>Step 1: Enter Course Duration and Grace Period </p>
                    <p className='font-bold'>-Course Duration: <span className='font-normal'>Specify how long your course will take (e.g., 6 months, 1 year).</span></p>
                    <p className='font-bold'>-Course Duration: <span className='font-normal'>Specify how long your course will take (e.g., 6 months, 1 year).</span></p>
                    <p className='font-bold'>-Grace Period: <span className='font-normal'>Indicate how many months after your course you will start paying EMI (e.g., none, 6 months).</span></p>
                </div>
                <div>
                    <p className='text-[#01378D] font-bold'>Step 2: Enter Loan Amount</p>
                    <p className='font-bold'>-Loan Amount: <span className='font-normal'>Input the total amount you wish to borrow for your education (e.g., ₹1,00,000, ₹30,00,000).</span></p>
                </div>
                <div>
                    <p className='text-[#01378D] font-bold'>Step 3: Enter Interest Rate</p>
                    <p className='font-bold'>-Interest Rate: <span className='font-normal'>Provide the annual interest rate offered by the lender (e.g., 8%, 20%).</span></p>

                </div>
                <div>
                    <p className='text-[#01378D] font-bold'>Step 4:  Choose Loan Tenure</p>
                    <p className='font-bold'>-Loan Tenure: <span className='font-normal'>Select the duration over which you plan to repay the loan (e.g., 1 year, 20 years).</span></p>

                </div>
                <div>
                    <p className='text-[#01378D] font-bold'>Step 5: Will You Be Paying During the Moratorium Period?</p>
                    <p className='font-bold'>-Moratorium Period: <span className='font-normal'>Indicate if you will be making any payments during the moratorium period (course duration plus grace period) or not.</span></p>

                </div>
                <div>
                    <p className='text-[#01378D] font-bold'>Step 6: Calculate EMI</p>
                    <p className='font-normal'>-Click on the <span className='font-bold'>"Calculate EMI" </span> button to see your monthly payment details.</p>
                </div>
                <p>After entering these details, our calculator will display your monthly EMI, total interest payable, and the overall repayment schedule.</p>
            </div>
            <div className='text-base py-8 flex flex-col gap-4'>
                <h5 className='text-xl text-center font-bold'>Factors That Affect Your Education Loan EMI</h5>
                <p>Several factors determine your Education Loan EMI. Understanding these can help you plan better:</p>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Loan Amount</li>
                    </ul>
                    <p>The amount you borrow directly impacts your EMI. A larger loan means higher monthly payments.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Interest Rate</li>
                    </ul>
                    <p>A higher interest rate increases your EMI, while a lower rate reduces it. Even a small change in the rate can make a big difference in your payments.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Loan Tenure</li>
                    </ul>
                    <p>The longer you take to repay the loan, the smaller your EMI will be. However, a longer tenure means you'll pay more interest over time.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Moratorium Period</li>
                    </ul>
                    <p>The moratorium period is the time after your course ends before you start paying EMIs. If you choose to pay during this period, it can affect your overall repayment strategy.</p>
                </div>

                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Impact of Financial Profile</li>
                    </ul>
                    <p>Your financial profile, or the financial background of your co-applicant, plays a crucial role in determining loan eligibility. Lenders assess:</p>
                    <p>-Income: The income of you and your co-applicant (parents or guardians).</p>
                    <p>-Credit Score: A higher credit score of the co-applicant improves loan approval chances.</p>
                    <p>-Other Financial Obligations: Existing debts or financial commitments may impact your loan eligibility.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Co-Applicant's Role</li>
                    </ul>
                    <p>Many lenders require a co-applicant (typically a parent or guardian) to back the loan. A co-applicant's financial stability (income and credit score) influences the loan amount, approval chances, and loan terms.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>The Loan Amount</li>
                    </ul>
                    <p>The amount of loan required plays a significant role. Larger loans for international education or courses with higher tuition fees may require additional documentation or a guarantor.</p>
                </div>
            </div>

            <div className='text-base py-8 flex flex-col gap-4'>
                <h5 className='text-xl text-center font-bold'>Benefits of Using EpiCred’s Education Loan EMI Calculator</h5>
                <p>Our Education Loan EMI Calculator offers numerous advantages to help you manage your education finances effectively:</p>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Fast and Efficient</li>
                    </ul>
                    <p>Get your EMI estimates instantly without any delays. Our calculator processes your inputs quickly, saving you time.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Accurate and Up-to-Date</li>
                    </ul>
                    <p>Trust our tool to provide precise calculations based on the latest interest rates and loan terms.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Compare Different Loans Easily</li>
                    </ul>
                    <p>Easily evaluate different loan options from top lenders side by side to choose the best one for your needs.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Plan Your Budget Effectively</li>
                    </ul>
                    <p>Understand your repayment obligations and plan your monthly budget accordingly to avoid surprises.</p>
                </div>

                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Secure and Confidential</li>
                    </ul>
                    <p>Your information is protected with our advanced security measures. We ensure your data remains safe and confidential.</p>
                </div>
            </div>

            <div className='text-base py-8 flex flex-col gap-4'>
                <h5 className='text-xl text-center font-bold'>Tips to Manage Your Education Loan Effectively</h5>
                <p>Ensuring a smooth repayment journey requires smart planning. Here are some tips to manage your education loan efficiently:</p>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Choose the Right Tenure</li>
                    </ul>
                    <p>Pick a loan tenure that balances manageable EMIs with the total interest payable. Shorter tenures reduce interest but increase monthly payments.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Maintain a Good Credit Score</li>
                    </ul>
                    <p>A higher credit score can help you secure loans at lower interest rates, saving you money in the long run.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Make Timely Payments</li>
                    </ul>
                    <p>Always pay your EMIs on time to avoid extra charges and reduce your loan principal faster.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Consider Prepayments </li>
                    </ul>
                    <p>If you receive a salary hike or any extra income, making prepayments can significantly reduce your loan burden and save on interest.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className='text-[#01378D] font-bold'>Stay Informed</li>
                    </ul>
                    <p>Keep track of your loan details and stay updated with any changes in interest rates or repayment terms.</p>
                </div>
            </div>

            <div className='text-base py-8 flex flex-col gap-4'>
                <h5 className='text-xl text-center font-bold'>FAQs</h5>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className=' font-bold'>What is an EMI?</li>
                    </ul>
                    <p>EMI stands for Equated Monthly Installment. It is the fixed amount you pay each month to repay your education loan, including both principal and interest.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className=' font-bold'>Can I use the EMI Calculator for Different Lenders?</li>
                    </ul>
                    <p>Yes, our Education Loan EMI Calculator allows you to enter different interest rates and loan tenures, enabling you to compare offers from various lenders effectively.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className=' font-bold'>Is there any cost to use the Education Loan EMI Calculator?</li>
                    </ul>
                    <p>No, using EpiCred's Education Loan EMI Calculator is completely free. It's designed to help you make informed financial decisions without any charges.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className=' font-bold'>How Accurate is the EMI Calculator?</li>
                    </ul>
                    <p>The Education Loan EMI Calculator provides estimates based on the information you input. For precise figures, it's recommended to consult directly with your lender.</p>
                </div>
                <div>
                    <ul className='list-disc pl-5'>
                        <li className=' font-bold'>What Documents Do I Need to Apply for an Education Loan?</li>
                    </ul>
                    <p>Usually, you'll need proof of admission, identity proof, address proof, income proof, and academic records. Check with your lender for specific requirements.</p>
                </div>
            </div>
            <div className='text-base flex flex-col gap-4  items-center py-8'>
                <p className='text-gradient font-bold text-xl'>Ready to Apply for an Education Loan?</p>
                <p>Take the next step towards your educational dreams. Explore the best education loan options tailored to your needs. Compare offers from top lenders and secure your future with EpiCred.</p>
                <button
                    className="shin bg-custom-effect max-w-[400px] p-3 px-9 rounded-10 mt-24 text-white font-bold hover:scale-105 transition-custom"
                    onClick={() => setFormDialogOpen(true)}
                >
                    Apply Now
                </button>
                <ClaimFormDialog
                    isShow={formDialogOpen}
                    onClose={handleFormClose}
                    prize={"Apply for Education Loan"}
                    leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                    onClickName='Education loan EMI Calculator'

                />
            </div>
        </div >
    )
}
