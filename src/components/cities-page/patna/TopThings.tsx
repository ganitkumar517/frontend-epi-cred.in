import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Patna</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>You will find a lot of loan options in Patna, such as State Bank branches in Boring Road, NBFC offices near Fraser Road, and so on. But with too many options comes confusion. One lender offers lower interest, another says “No collateral,” and someone else is promising faster loan approval. But you should not rush. Your situation is unique. The college you are going to, whether it is in India or abroad, the course, your co-applicant’s income, all of that matters. So before applying, at least keep these 3 things in mind:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rate Type</p>
                                <p className=''>Even a small change in interest rate can affect your total repayment by thousands of rupees. Generally, public sector banks like SBI or Bank of Baroda offer lower interest, but take longer with the process. NBFCs like InCred Finance, Avanse, or Auxilo move faster and are more flexible, but their interest rates are a bit higher.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Processing Time and Disbursal Speed</p>
                                <p className=''>How quickly do you need the money? If your admission deadline is close and you need fast disbursal, NBFCs are usually the better option. They can process your loan within a few days. Banks, especially public ones, might take 1 to 2 weeks or more. Also, some NBFCs allow digital applications, and faster customer service. So if time is tight, speed really matters.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money</p>
                                <p className=''>Suppose your total cost comes to INR 20 lakhs. Most public banks will only fund up to 85–90% of that. That means you or your family have to arrange the remaining 10–15% from your side. This amount is called margin money. On the other hand, NBFCs usually okay funding 100%, no margin money needed. So, if you are worried about how to arrange the extra funds, you might want to lean towards NBFCs.</p>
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
