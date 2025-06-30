import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                <span className='text-gradient'>  Repayment Terms and Moratorium Period for </span> Canada Education Loan
            </h2>
            <p className='md:text-sm text-xs    font-light'>When choosing a lender for your education loan, it is important to consider the repayment structure. Applicants should pay attention to the repayment tenure and the availability of moratorium repayment options. Lenders offer various repayment plans such as partial simple interest (PSI), simple interest (SI), and equated monthly instalments (EMI).</p>
            <p className='md:text-sm text-xs    font-light'>There are two important things to keep in mind while choosing an education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Repayment tenure</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Education loans for Canada typically come with a repayment tenure of 10 to 15 years, including the moratorium period. The borrower must repay the full loan amount within this time frame.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Repayment during moratorium period</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Most lenders do not require any repayment during the moratorium period, which generally includes the duration of the course plus a grace period, usually totaling around 10 to 15 years.",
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

export default RepaymentTerms
