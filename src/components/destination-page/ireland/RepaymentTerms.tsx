import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                <span className='text-gradient'>  Repayment Terms and  </span> Moratorium Period
            </h2>
            <p className='md:text-sm text-xs    font-light'>When selecting a lender for your education loan, it is important to consider the repayment structure. Applicants should review the repayment tenure and check if moratorium repayment options are available. Lenders generally offer different repayment plans such as partial simple interest (PSI), simple interest (SI), or equated monthly instalments (EMI).</p>
            <p className='md:text-sm text-xs    font-light'>Here are two key factors to keep in mind while choosing an education loan for Ireland:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Repayment tenure</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Education loans for studying in Ireland typically come with a repayment period of 10 to 15 years, including the moratorium. Borrowers are expected to repay the full loan amount within this period.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Repayment during moratorium period</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "In most cases, students are not required to start repayment during the moratorium period, which usually includes the course duration and an additional grace period of 6 months to 1 year after graduation.",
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
