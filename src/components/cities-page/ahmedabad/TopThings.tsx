import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Ahmedabad</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Living in Ahmedabad means you have access to multiple banks and NBFCs that offer education loans. There is Navrangpura, Prahlad Nagar, and every major financial institution has a presence here. While having so many choices is great, it can get overwhelming quickly. One bank might promise zero collateral, another offers attractive repayment options, and someone else says you will get the money within a week. But the best loan for someone else might not be the best loan for you. Before you fill out that application form, think: What is important to me? What can my family manage comfortably? You should definitely consider the following factors:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rate Type</p>
                                <p className=''>Many students only look at the interest rate percentage and ignore the type of rate offered. But there is a big difference between fixed and floating interest rates. Fixed rates stay the same throughout the loan term. Floating rates change depending on the market, RBI policy, etc. </p>
                                <p>In Ahmedabad, private banks and NBFCs like Credila or Avanse often offer floating rates, which can go up or down during the loan period. Government banks like SBI usually have fixed rates (or semi-fixed). If you want predictability in your EMIs, fixed might be safer. If you’re okay with some ups and downs (and possibly lower rates in future), floating could work.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period</p>
                                <p className=''>This is the relaxation period you get after your course ends, before you start paying EMIs. Most lenders give a buffer of 6 to 12 months. During this time, some public sector banks do not charge interest, while NBFCs and private banks usually do. Some NBFCs may ask you to pay a small amount every month just to reduce your final EMI load.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money</p>
                                <p className=''>Margin money is basically the part of your education cost you will have to pay from your pocket. For example, if your total cost is INR 15 lakhs and the lender offers 90% funding, you will need to arrange INR 1.5 lakhs yourself. Mostly, government banks have a 10–15% margin requirement. But many NBFCs and private banks cover up to 100% of the cost. So, if arranging that extra bit of money feels difficult, look for a lender that does not ask for margin money or offers full financing.</p>
                            </div>,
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
    )
}

export default TopThings
