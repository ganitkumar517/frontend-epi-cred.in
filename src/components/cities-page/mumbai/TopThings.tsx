import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Mumbai</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>As a student living in a Tier 1 city like Mumbai, you will come across many loan options and lenders. That is a good thing. But it can also get confusing. By comparing interest rates and taking into account repayment terms and hidden fees, knowing what to look for can help you avoid trouble later. Here, we point out some of the essential things that every student in Mumbai should keep in mind while availing an education loan. Spending the time now comparing and researching these aspects can save you money and anxiety later.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>This is something many students miss, but it is actually really important. The moratorium period is the time when you are not required to repay the loan, usually during your course and a few months after it ends. It can range from 6 to 12 months or even more. Government banks generally do not ask you to pay interest during this time. But private banks and NBFCs often charge compound interest. Some NBFCs do give the option to pay partial interest, which can help reduce your burden once repayment starts. So,  always ask your lender about this. </p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>Banks usually ask you to contribute a part of the total cost and this is called margin money. It’s normally around 10–15% of the fees. So, if your total cost is ₹20 lakhs, you may need to arrange INR 2–3 lakhs yourself. NBFCs, on the other hand, often provide 100% of the required amount, which means you don’t need to bring in anything from your side. This can be a big relief, especially if arranging that extra amount is difficult.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rates </p>
                                <p className=''>Even a small difference in interest rate can make a big change in how much you repay in total. Public banks usually have slightly lower rates but stricter rules. Private lenders and NBFCs may have higher rates, but they offer more flexibility and faster processing. Always compare interest rates across 2–3 lenders and look at whether the rate is fixed or floating. A small effort in checking this now can save you lakhs in the long run.</p>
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
