import React from 'react'

const RepaymentTerms = () => {
    return (
        <div className='flex flex-col justify-center items- gap-6  lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
                Repayment Terms of
                <span className='text-gradient'> ICICI Education Loan</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light '>Students who opt for an ICICI education loan can benefit from a moratorium period which includes the course duration + 12 months after they graduate. This means that they do not need to start EMI payments immediately and allows them to get settled in their career.
            </p>
            <p className='text-justify  md:text-sm text-xs  font-light '>ICICI Bank offers students a repayment tenure of up to 15 years, making it easier to manage their finances post-graduation. During the study period, they can choose from multiple repayment options—Simple Interest, Direct EMI, or SI-FD. This flexibility ensures that loan repayment is stress-free and aligned with their earning potential.
            </p>
        </div>
    )
}

export default RepaymentTerms
