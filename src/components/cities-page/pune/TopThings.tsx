import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Pune</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Living in a city like Pune gives you access to many banks and NBFCs offering education loans. Lots of choices are wonderful, but sometimes it can be completely overwhelming. One lender will promise to check you out really fast, another will not accept collateral, and then there's one with extremely flexible payment terms. So how do you choose which one to go with? .</p>
            <p className='md:text-sm text-xs font-light'>Every student has a different situation, and there are loads of things that matter, be it your college, course or something else. Before you jump into a decision, take a step back. What do you really need? Thinking it through first is the best way to avoid regrets and get a result you are happy with.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Processing Time</p>
                                <p className=''>How fast you get your loan approved can make a big difference. This factor becomes more important if you are tight on time. Public sector banks often take longer because they follow strict rules and paperwork. NBFCs and private banks are quicker and more flexible most of the time. If you need the money fast to pay your admission fees or book your hostel, processing time is a major factor to check.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period</p>
                                <p className=''>This is the “break” period before you start paying back your loan. Most lenders offer 6 to 12 months of moratorium after your course ends. Government banks usually do not charge interest during this time, but private banks and NBFCs might. Some NBFCs give you an option to pay a small amount during this period, which helps reduce your EMI later.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Loan Repayment Flexibility</p>
                                <p className=''>Government banks often expect you to pay 10–15% of the total course cost from your own pocket. This is called margin money. NBFCs are more flexible and usually fund the full amount. If arranging extra money upfront is difficult, be sure to check this before applying. Having to arrange margin money can sometimes delay your admission process, so it is important to plan for it early. Also, keep in mind that some lenders may have different rules depending on the course or institute.</p>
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
