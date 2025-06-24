import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans for the UK</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Once your student loan is approved, you have two options for accessing the disbursed funds. You can either withdraw the entire amount at once or choose instalment-based disbursements based on your needs.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4">
                        {[
                            <p><span className="font-semibold">Tuition Fees:</span> The cost of your course or program.</p>,
                            <p><span className="font-semibold">Books and Supplies:</span> Essential materials for your studies.</p>,
                            <p><span className="font-semibold">Living Expenses:</span> Housing, food, and other daily costs.</p>,
                            <p><span className="font-semibold">Transportation:</span> Travel costs for commuting to and from campus. Two-wheelers cost up to INR 50,000 is covered.</p>,
                            <p><span className="font-semibold">Study Equipment:</span> Laptops, software, and other tech tools.</p>,
                            <p><span className="font-semibold">Miscellaneous Fees:</span> Lab fees, activity charges, and more.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className='text-justify  md:text-sm text-xs  font-light'>Choose the disbursement method that suits your financial situation best.</p>
        </div>
    )
}

export default ExpenseCovered
