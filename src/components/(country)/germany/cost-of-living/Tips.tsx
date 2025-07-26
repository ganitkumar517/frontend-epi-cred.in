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
                    <p className='md:text-sm text-xs font-semibold py-3'>Here are some tips to manage the cost-of-living expenses and avoid overspending:</p>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            <p>Opt for shared accommodation or student housing</p>,
                            <p>Buy groceries in bulk and cook at home.</p>,
                            <p>Buy second-hand furniture and winter clothes</p>,
                            <p>Use a student ID for local discounts</p>,
                            <p>Buy second-hand furniture and winter clothes</p>,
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
                <CTAButton description='Know the real cost of living in Germany! Use the EpiCred Cost of Living Tool to plan smart.' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
