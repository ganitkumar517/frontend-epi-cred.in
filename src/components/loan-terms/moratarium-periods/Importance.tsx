import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Importance = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Importance of   <span className='text-gradient'>Moratorium Period</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Payment holiday or Moratorium period helps students to concentrate fully on studies not to repay the EMI, and many other importance of moratorium period. Let's understand with breakdown the topic. </p>
            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-[#4479CE]'>Credit Score Protection:</strong>  No EMIs to pay during moratorium period so during this period missed payment doesn't count so your CIBIL score stays untouched. </p>,
                    <p><strong className='text-[#4479CE]'>Clear Repayment Planning:</strong>  After completion of course or during the study, you can plan your financial plan to avoid any financial hassle. </p>,
                    <p><strong className='text-[#4479CE]'>Grace after Moratorium Period:</strong>  Lenders add extra months after the course ends, so you get secure job to start to repay the loan.   </p>,
                    <p><strong className='text-[#4479CE]'> Reduced financial stress:</strong> Lender sometimes pays the only interest during the moratorium period, please read all the terms and conditions before applying for the education loan. </p>,
                    <p><strong className='text-[#4479CE]'> Government Subsidy Scheme:</strong> Many students are also available for the subsidy schemes, eligible students to pay zero interest during the moratorium period. </p>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77] mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Advantages of   <span className='text-gradient'>Moratorium Period</span>
            </h2>
            <div className="grid grid-cols-1  gap-6">
                {[
                    <p><strong className='text-[#4479CE]'>Financial aid During Studies:</strong> Students can focus on their education without the stress of immediate loan repayments. </p>,
                    <p><strong className='text-[#4479CE]'>Time to Secure Employment:</strong> The additional 6 to 12 months post-course completion provides a buffer to find suitable employment. </p>,
                    <p><strong className='text-[#4479CE]'>Credit Score Protection:</strong>   No repayments during this period mean no risk of default, thus safeguarding the borrower's credit score. </p>,
                    <p><strong className='text-[#4479CE]'> Flexibility for Co-applicants:</strong>  Co-applicants, often parents, are not burdened with repayments during the student's study period.</p>,
                    <p><strong className='text-[#4479CE]'> Opportunity for Financial Planning:</strong>  Borrowers can plan their finances and repayment strategies effectively during this time. </p>
                ].map((text, index) => (
                    <div key={index} className="flex items-start justify-start gap-4 ">
                        <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                        <p className="md:text-sm text-xs">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Importance
