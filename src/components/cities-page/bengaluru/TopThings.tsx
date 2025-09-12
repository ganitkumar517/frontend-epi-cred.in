import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Bengaluru</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Living in a city like Bengaluru definitely comes with benefits. There are so many banks and NBFCs offering education loans here. But too many options can get confusing real fast. One lender offers low interest, another says “no collateral,” and a third promises faster disbursal. You do not need to rush. Your situation is different from someone else’s. Your college, your course, your family's income, all of it matters. If you really know what things to check before applying, you will avoid last-minute surprises and make a much smarter choice.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>This is the break you get after your course before you start paying back. Most government banks give you 6 to 12 months to settle in and get a job. During this period, they may not ask for EMI or even interest. But NBFCs usually charge simple or compound interest during the moratorium. Some NBFCs give a balanced option where you pay only  INR 2,000–INR 5,000 per month during your course to reduce the burden later. This can really help if you don’t want a huge EMI later on.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>If you are planning to go with a government bank, keep this in mind. They usually fund around 85–90% of the total cost. The rest (10–15%) you or your family need to arrange. This is called margin money. On the other hand, NBFCs are usually okay with funding 100% of your education costs. So, if you are worried about how to arrange that extra 10–15%, going with an NBFC might make things easier.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rates </p>
                                <p className=''>Even a 1% difference in interest rate can change your total repayment by a lot. In general, public sector banks like SBI or Bank of Baroda give lower rates, but they take longer with paperwork. NBFCs like Avanse, InCred, or Auxilo move faster and are more flexible, but their interest is usually higher.</p>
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
