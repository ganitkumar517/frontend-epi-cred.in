import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans for Ireland</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Well, if you have thought of taking a study loan to study in Ireland, it becomes very important to choose a lender and a loan scheme wisely. It is always good to check what is covered under the education loan that you are taking apart from the tuition fees. It is obvious that your education loan won’t cover everything under the sun, but it should at least cover your living expenses, air ticket, health insurance and laboratory fees.</p>
        </div>
    )
}

export default ExpenseCovered
