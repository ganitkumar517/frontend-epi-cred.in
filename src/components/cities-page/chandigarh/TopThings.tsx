import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Chandigarh</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Chandigarh has no shortage of lenders. You will get access to nationalized banks, private NBFCs. In short, you have a whole menu of options. But with so many offers, it can get a little confusing. One says no collateral, another promises faster approval, and someone else is advertising low EMIs. You should not rush because every student’s case is different. So, before you fill out that loan form, think, what is the right one for you? Below are some things you should really look at:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Processing Time</p>
                                <p className=''>This is important if you have already received your admit and deadlines are tight. Public sector banks like SBI or PNB usually take more time due to their paperwork and formal processes. On the other hand, private banks and NBFCs like ICICI, Avanse, or InCred often process loans much faster. So if time is not on your side, go for lenders that are known to move quickly.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period</p>
                                <p className=''>The moratorium is the pause you get before you need to start repaying your loan. Most lenders give you 6–12 months after your course ends. Some banks won’t charge interest during this time, which can save you a good chunk of money. But many NBFCs might ask you to pay simple interest or a small fixed amount every month during your course. It is worth checking this in detail before finalizing your lender because it could affect your EMI later.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Loan Repayment Flexibility</p>
                                <p className=''>Once your studies are over and you start working, your repayment journey begins. But not every job pays the same. Here, repayment flexibility helps. There are certain lenders who provide step-up EMIs, i.e., you pay lower in the initial phase and then step up later on. They might even provide concessions if you lose your job or switch your profession. If you are not sure about how your life post-education is going to be, opt for a lender who provides flexible repayments. It can take a lot of pressure off your shoulders.</p>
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
