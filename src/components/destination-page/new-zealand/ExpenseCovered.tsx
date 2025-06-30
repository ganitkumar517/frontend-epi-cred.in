import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans for the New Zealand</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>When you decide to choose an education loan for New Zealand, carefully go through the list of expenses it will cover. You should go with the one that suits your needs because studying abroad comes with many expenses apart from the tuition fees. This is the list of expenses that your education loan for New Zealand should cover:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4">
                        {[
                            "Admission fees",
                            "Tuition Fees",
                            "Cost of Living",
                            "Air Travel Tickets",
                            "Health Insurance",
                            "Study Materials",
                            "Laboratory Fees "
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
