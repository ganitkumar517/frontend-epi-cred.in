import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Gurugram</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Staying in a city like Gurugram has the benefit of having numerous banks and NBFCs that will give you an education loan. However, because there are so many, it gets a bit confusing. If you know what to watch out for, you can steer clear of the hassle and save yourself some cash in the long run. So, here are a few things to keep in mind when you are looking for an education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>This is one of those things many students forget to ask about, but it really matters. A moratorium period is the time during which you do not have to start paying the EMIs in full. Usually, it covers the duration of your course plus 6–12 months after that. Government banks often give you a full break, but some NBFCs may ask you to pay simple or partial interest during this time. So, you should be asking the lender exactly how their moratorium works, so you know what to expect and can plan better.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>This is the part of your education cost that you need to pay from your own pocket. It is usually around 10–15% of the total fee. Suppose, if your course costs INR 20 lakhs, the bank may ask you to pay INR 2–3 lakhs from your side. NBFCs like Avanse or Leap Finance often offer full financing with no margin money required. If you are low on savings, this can be a good option to look into.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rates </p>
                                <p className=''>Even a small change in interest rate can make a big difference in your total repayment. Public banks like SBI and Bank of Baroda usually offer lower rates. But the catch is that they may take longer to process and come up with more paperwork. On the other hand, NBFCs like Avanse or InCred may be quicker and more flexible but can charge a bit more in interest. So always check if the rate is fixed or floating, and compare a few lenders before you make a decision.</p>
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
