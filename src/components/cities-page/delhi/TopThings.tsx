import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TopThings = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Things to Consider When
                <span className='text-gradient'> Applying for an Education Loan in Delhi</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>As an aspiring student who lives in a Tier 1 city, you will come across many options and lenders to take your education loan. This could be a little confusing. From comparing lenders and interest rates to understanding hidden charges and repayment terms, being informed is key. Before you apply, here are some important factors every Delhi student should keep in mind to avoid mistakes and get the best deal.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Moratorium Period </p>
                                <p className=''>If you take your education loan from a bank, they usually have margin money requirements. This ranges between 10 to 15% of the fees. NBFCs are flexible in this way as they provide 100% financial aid. So, always look for this factor as you may need to arrange some money if you apply through a bank.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Margin Money </p>
                                <p className=''>This is a major factor. Many Banks and NBFCs do provide a moratorium period. Now, a moratorium period can last from 6 to 12 months, and this may change from lender to lender. Public sector banks usually do not require students to pay simple interest during the moratorium period. In contrast, private banks and NBFCs typically charge compound interest during this time. However, many NBFCs offer the option to pay partial interest during the moratorium to reduce the overall repayment burden later.</p>
                            </div>,
                            <div className='flex flex-col gap-3'>
                                <p className='font-bold'>Interest Rates </p>
                                <p className=''>Interest rates decide how much you need to repay over the period. Even 1% increase or decrease can make a big difference. Look for this factor as banks may charge a bit lower interest rates, and on the other hand, NBFCs have a bit higher interest rates. But NBFCs are more flexible.</p>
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
