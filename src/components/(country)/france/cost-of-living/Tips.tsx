import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Tips = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Manage the
                <span className='text-gradient'> Cost of Living in France </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <p className="md:text-sm text-xs font-semibold py-3">Below are some tips to make your finances better managed:</p>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>
                                Choose government health insurance instead of private insurance.
                            </p>,
                            <p>
                                Apply a student discount for purchasing groceries, books, and utility items.
                            </p>,
                            <p>
                                Plan a monthly budget before buying anything like household items.
                            </p>,
                            <p>
                                Avoid eating out, owning a vehicle, and gadgets if it's not useful for your studies.
                            </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center  mt-6'>
                Can Education Loans
                <span className='text-gradient'> Cover Living Expenses too?</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs font-light py-3'>Most education loans abroad can cover the living expenses of the students till the moratorium period. The expenses include accommodation, food, travel, health insurance, books, and personal expenses. Banks (Public / Private) and NBFCs offer comprehensive coverage with competitive interest rates. Here is the list of expenses generally covered by the education loan,</p>
                <p className='md:text-sm text-xs font-semibold '>Here is the list of expenses generally covered by the education loan,</p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 max-w-full justify-between">
                        {[
                            "Tuition fees",
                            "Living expenses",
                            "Travel expenses",
                            "Books, gadgets, and other academic costs "
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs text-nowrap">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <CTAButton description='Click to explore the perfect loan option for studying in France. Take the First step toward studying in France hassle-free.' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
