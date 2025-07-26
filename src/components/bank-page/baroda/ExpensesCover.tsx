import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCover = () => {
    return (
        <div className='lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                What Expenses Are Covered by
                <span className='text-gradient'> Bank of Baroda Education Loans?</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light py-6'>
                Bank of Baroda education loans cover most of the expenses of pursuing studies in India or abroad. The following is a brief list of expenses normally covered by the Bank of Baroda Education Loan schemes (e.g., Baroda Scholar, Baroda Gyan, and others):
            </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Fee payable to college/institution/university/school/hostel.",
                            "Examination/library/laboratory fee.",
                            "Hostel fees/charges.",
                            "Caution deposit, building fund/refundable deposit supported by institution bills/ receipts, subject to condition that the amount does not exceed 10% of the total tuition fees for the entire course.",
                            "Purchase of books//instruments/uniforms.",
                            "Purchase of Personal computer/laptop - essential for completion of the course.",
                            "Insurance premium for student/borrower, if any opted by the student.",
                            "Any other expenses required to complete the course, such as study tours, project work, thesis, etc.",
                            "Cost of external coaching/tuition is not to be considered."
                        ].map((text, index) => (
                            <div key={index} className="flex items-start justify-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] " />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className=' mt-12'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Need help getting a Bank of Baroda Education Loan? Contact us today for expert guidance and a hassle-free loan process.
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>

        </div>
    )
}

export default ExpenseCover
