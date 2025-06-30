import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans for the France</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Studying in France offers great opportunities, but the costs can be high. On average, living expenses, including accommodation, food, transportation, and personal costs, total around INR 91,000 approx.</p>
            <p>Plan your finances carefully to manage these expenses while studying abroad in France. It is important to make a note of all the expenses that will be covered by your education loan. While different lenders offer different types of coverage here are the common ones:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3'>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <p><span className="font-semibold">Tuition Fees</span></p>,
                            <p><span className="font-semibold">Laboratory, library fees  </span></p>,
                            <p><span className="font-semibold">Accommodation charges</span> </p>,
                            <p><span className="font-semibold">Caution deposit, other deposits </span> </p>,
                            <p><span className="font-semibold">Other expenses like travel, recreational expenses, books and supplies, and miscellaneous expenses</span> </p>,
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

export default ExpenseCovered
