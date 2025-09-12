import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Nagpur</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>You are living in a city where you have got access to all major banks and NBFCs. So, you have options. But having more options can also confuse you. So this is a simple breakdown of the most important things you should check before finalizing your education loan: </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>This is basically a break you get after your studies before the repayment starts. Public banks usually offer a full moratorium, no EMI, no interest during your course + a few months after. But NBFCs and private lenders might ask you to pay some interest during this period. Some NBFCs offer flexible options like partial interest payment, which can help reduce your overall burden later. So you should always ask about the moratorium clearly. Do not ignore it because it can seriously impact your finances once you graduate.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>This is something banks ask for. It means they want you to pay a small part of the total cost from your own pocket. Usually, it is 10–15%. So if your full education cost is INR 20 lakhs, you might have to arrange INR 2–3 lakhs on your own. NBFCs are better here because they often fund 100% of the amount, so you do not need to worry about arranging extra cash. </p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rates </p>
                                <p className=''>Even a 1% difference in interest rate can change your total repayment amount by a lot. Public banks usually offer lower rates but may take longer and have stricter rules. NBFCs and private lenders are quicker and more flexible, but their interest rates are slightly higher. You should be making sure you compare interest rates between at least 2–3 lenders. Also, check if the rate is fixed or floating because floating rates can increase over time.</p>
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
