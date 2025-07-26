import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Tips = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips for Managing the
                <span className='text-gradient'> Cost of Living in the UK </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <p className="md:text-sm text-xs font-semibold py-3">Here are tips to manage the cost of living in UK :</p>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>
                                Sharing accommodation with fellow students or friends helps in decreasing the cost of living.
                            </p>,
                            <p>
                                Many company portals and utility websites offer student discounts for travel, food, and shopping. Use student discount offers to reduce the cost and manage the expense wisely.
                            </p>,
                            <p>
                                Cook meals at home and shop at budget supermarkets (Aldi, Lidl)
                            </p>,
                            <p>
                                Tracking expenses using budgeting apps helps in financial management and pre-planning your future.
                            </p>,
                            <p>
                                Explore part-time work and participate in college events to upskill your skills and social activities.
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
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center md:mt-6 mt-4 '>
                Can Education Loans Cover
                <span className='text-gradient'> Living Expenses in the UK?</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs font-light py-3'>Most students think student loan covers only the tuition fees of the university/college, but most education loans cover the tuition fees, accommodation, food, travel fare, etc. </p>
                <p className='md:text-sm text-xs font-semibold '>Here is the list of expenses included in the education loan: </p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 xl:gap-0 gap-4 justify-between">
                        {[
                            "Accommodation ",
                            "Food",
                            "Travel",
                            "Health insurance",
                            "Study Materials and Stationery "
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <CTAButton description='Click to explore the perfect loan option for studying in UK. Take the First step toward studying in UK hassle-free.' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
