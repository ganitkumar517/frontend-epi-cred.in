import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans for the Australia</span>
            </h2>
            <div className='flex flex-col gap-1'>
                <p className='text-justify  md:text-sm text-xs  font-light'>An education loan to Germany might cover everything from your tuition fees to living expenses, travel costs, laboratory fees, and the purchase of books and laptops. </p>
                <p className='text-justify  md:text-sm text-xs  font-light'>This depends on the lender who finances your education loan. So, make sure to go through all the listed expenses your lender would cover with your loan. Some lenders may also provide one economy-class return ticket between India and the country where the student is studying as travel expenses. </p>
            </div>
            <p className='text-justify  md:text-sm text-xs  font-light'>With so many options out there in the market it is important to have a deep understanding about your education loan. Connect with our experts at EpiCred today to get expert advice on the best option tailored perfectly to your needs.</p>
        </div>
    )
}

export default ExpenseCovered
