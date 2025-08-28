import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Chennai</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Living in a big city like Chennai definitely has its perks. You get access to tons of banks and NBFCs that offer education loans. But the more choices you have, the more confusing it gets. One bank gives you a lower interest rate, another promises faster processing, and someone else tells you about zero collateral. The big question is how do you know what actually works best for you? </p>
            <p className='md:text-sm text-xs font-light'>Every student’s situation is different. Your course, your college, your financial background, all play a role. So, before jumping in and picking up a lender, it is really important to take a step back and look at the bigger picture. If you know what factors matter the most, you will avoid the common mistakes many students make.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rate</p>
                                <p className=''>Even a small difference in interest rate can affect how much you end up paying overall. Public banks usually offer lower interest rates, but they may take more time to process the loan. NBFCs are quicker and more flexible, but their rates are slightly higher. Compare both and pick the one that suits your situation best. </p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period</p>
                                <p className=''>This is the “relax” period before you start repaying your loan. Many lenders give you a break of 6 to 12 months after your course ends. Government banks usually do not ask for interest during this time. But private banks and NBFCs may charge compound interest. Some NBFCs do offer a middle path. So, you can pay a small amount every month during this period to lower your EMI later.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money</p>
                                <p className=''>If you are planning to take a loan from a government bank, they might not give you 100% of the total amount. You may have to arrange 10–15% of it yourself. This is called margin money. But NBFCs are flexible here and usually fund the full cost. So, if arranging extra money is a problem, this is something you really need to check before applying.</p>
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
