import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Hyderabad</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Now that you know what is covered, let us talk about how to choose the right loan. In a city like Hyderabad, you will get plenty of choices. There are big names like SBI and ICICI. NBFCs are also popular like InCred, Avanse, and Auxilo. But every loan is different, and so is your situation. So, do not blindly go for what your friend picked. Look at these major points before saying yes: </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>This is the break you get after your course ends. Basically, it is time to find a job before you start paying back the loan. Most government banks give you a 6 to 12-month grace period, and some do not even charge interest during this time. NBFCs usually work differently. They might ask you to pay interest during your course, or a small, fixed amount every month like INR 2,000–5,000. It reduces your EMI later but adds a bit of pressure now. If your family can handle a small monthly payment, this option can really help in the long run.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>This is something students often miss. Public banks usually do not fund 100% of your total costs. They will ask you or your parents to arrange 10–15% from your own pocket. That is called margin money. But NBFCs are a bit more relaxed. They often cover up to 100%, including stuff like laptops and living expenses. If arranging that extra bit is going to be tough for your family, it is worth looking at NBFCs more seriously.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Loan Processing Time</p>
                                <p className=''>If your admission deadline is around the corner, waiting for weeks to get a loan sanctioned is not ideal. Some public banks can take time because of multiple visits, more paperwork, and slower approvals. On the other hand, NBFCs and private banks usually move faster. Some even give in-principle approval within 48–72 hours if your documents are ready. If your college has already sent you a fee payment deadline, you will want to go with a lender that does not make you wait too long.</p>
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
