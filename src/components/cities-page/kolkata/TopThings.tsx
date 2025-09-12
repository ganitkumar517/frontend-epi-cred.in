import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Kolkata</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Living in Kolkata gives you access to a wide range of banks and NBFCs that offer education loans. While it is great to have options, it can also get confusing pretty fast. One bank promises low interest, another says they won’t ask for collateral, and a third one offers super-fast processing. So, it becomes difficult to choose one. But every student’s situation is different. Before you jump into applying for a loan, take a minute to think about what you really need. The right loan is not always the one with the lowest interest, it is the one that fits your needs best. </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Processing Time</p>
                                <p className=''>If your admission deadline is around the corner, this becomes very important. Public banks like SBI or PNB usually take longer. The reason is that they have more paperwork and formal checks. Private banks and NBFCs in Kolkata, like ICICI or Avanse, are quicker and more flexible. So, if time is short, make sure to go with a lender known for fast processing.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>This is the period after your course ends when you do not have to start repaying the loan immediately. Most banks give you a 6 to 12 month breather. Government banks often do not charge interest during this time, but many NBFCs and private banks do. Some NBFCs might ask you to pay a small amount, like INR 2,000 – INR 5,000 per month, to reduce your EMI later. It is good to ask about this before choosing your lender.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money</p>
                                <p className=''>This is the portion of your total cost that you or your family have to pay on your own. Government banks usually ask for 10%–15% as margin money. For example, if your course costs ₹10 lakhs, you might have to arrange ₹1–1.5 lakhs yourself. But NBFCs usually fund the full amount, which is helpful if you're short on savings. So if arranging extra funds is a concern for you, go with a lender that offers 100% financing.</p>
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
