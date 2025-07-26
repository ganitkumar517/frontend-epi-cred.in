import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Tips = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Manage
                <span className='text-gradient'> Living Expenses </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>
                                <strong>  Budget estimation:</strong> Create a budget and track your expenses. Creating a budget gives you an idea of how to manage the cost of living.
                            </p>,
                            <p>
                                <strong> Monthly Expense Tracker:</strong>  It's good to track your monthly expenses so you can plan your upcoming month's budget easily.
                            </p>,
                            <p>
                                <strong> Look for student discounts:</strong> it's good to search for student discounts, so before purchasing, look for student discounts.
                            </p>,
                            <p>
                                <strong> Cook at home:</strong> Cooking at home is not only cheaper but also a healthier option than eating out. Other than this, food waste issues also do not occur.
                            </p>,
                            <p>
                                <strong> Use public transport:</strong>  Using public transportation is a cheaper option than buying a car or bike, so save money and reduce your carbon footprint.
                            </p>,
                            <p>
                                <strong> Share accommodation:</strong>  if you are living in off-campus accommodation, it's good to have roommates who can help split rent and utilities.
                            </p>,
                            <p>
                                Some other tips like buying a used textbook and participating in campus events that offer free resources.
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
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Can Education Loans
                <span className='text-gradient'> Cover Living Expenses too?</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs font-light py-3'>Most education loans can cover the living expenses too, including accommodation, food, travel, health insurance, books, and personal costs. Banks (Public / Private) and NBFCs offer comprehensive coverage with competitive interest rates. Here is the list of expenses generally covered by the education loan,</p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Tuition fees",
                            "Living expenses",
                            "Accommodation fees",
                            "Travel expenses",
                            "Study Materials"
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <CTAButton description='Click to explore the perfect loan option for studying in USA. Take the First step toward studying in USA hassle-free.' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
