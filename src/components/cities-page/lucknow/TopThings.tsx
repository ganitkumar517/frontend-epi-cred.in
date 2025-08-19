import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Lucknow</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>You are in Lucknow, so you have no shortage of banks and NBFCs around. You will find branches everywhere. But the thing is that just because there are so many options does not mean it is easy to choose. One bank will say, “No collateral needed.” Another will say, “We will give you the loan in 5 days.” Someone else will offer “Lowest interest rate.”   </p>
            <p className='md:text-sm text-xs font-light'>But what works for someone else might not work for you. So before you apply, you have to think about your own situation. What can your family handle comfortably? What matters more to you? Is it lower EMI or no property collateral? The following things you should look at carefully:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rate Type</p>
                                <p className=''>Do not just look at the number. You also need to check what type of interest rate they are offering. A fixed interest rate means your EMI stays the same every month, which helps if you want to plan your expenses in advance. A floating rate, on the other hand, might start low but can increase later depending on the market. In Lucknow, public banks like SBI or PNB offer fixed or semi-fixed interest, while NBFCs like Credila and Avanse mostly go with floating rates.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period</p>
                                <p className=''>Another thing you should check is the moratorium period. This is basically the time you get after finishing your course, before you have to start paying EMIs. Most banks give you 6 to 12 months. Now, public banks usually won’t charge interest during that time, but NBFCs and private banks often will. Some of them might even ask you to pay something small every month. It may be just an interest, so that your final EMI is not too high. If you are not sure when you will start earning after the course, you should pay attention to this. It can make a big difference.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money</p>
                                <p className=''>Lastly, there is something called margin money. This is the part of your total education cost that you will have to pay from your own pocket. Suppose your entire course cost is INR 15 lakhs and the bank agrees to fund 90%. That means you will have to arrange INR 1.5 lakhs yourself. Public banks usually ask for a 10–15% margin. But many NBFCs and private banks can go up to 100% financing. If money is tight at home and you do not want to put pressure on your family, it makes more sense to go for full coverage. The bottom line is that before filling out any application form, sit down and figure out what matters most for your situation and don’t go by what someone else chose.</p>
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
