import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                <span className='text-gradient'> Repayment Terms and Moratorium Period </span> for US Education Loan
            </h2>
            <p className='md:text-sm text-xs    font-light'>When choosing a lender for your educational loan, it is necessary to keep in mind the repayment structure. Applicants should keep in mind repayment tenure and the availability of moratorium repayment options. Various repayment tenures are offered, including partial simple interest (PSI), simple interest (SI), and equated monthly instalments (EMI).</p>
            <p className='md:text-sm text-xs    font-light'>There are two important things to be kept in mind while choosing an education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>Repayment tenure</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Education loan to the USA has a repayment tenure of 10-15 years including the moratorium period. The entire loan amount must be paid back during this time.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <p className='md:text-base text-xs font-bold py-4'>Repayment during moratorium period</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Most loans do not require any repayment during the moratorium period (during the duration of course + grace period of 10-15 years)",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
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
