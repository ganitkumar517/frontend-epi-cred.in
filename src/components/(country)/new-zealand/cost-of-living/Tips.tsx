import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Tips = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Manage the
                <span className='text-gradient'> Cost of Living in New Zealand </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <p className="md:text-sm text-xs font-semibold py-3">Below are some tips to minimize the cost of living and overspending:</p>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>
                                Avoid Frequent eating in Cafes and restaurants, which not only increases the expense but also bad impact on your body.
                            </p>,
                            <p>
                                If you want to minimize your expenses, try to plan a monthly budget estimation and look for student discount offers for shopping.
                            </p>,
                            <p>
                                Instead of using your vehicle, use public transport and walk if the distance is short to your destination.
                            </p>,
                            <p>
                                Choose the place wisely to stay; some places are overpriced and maximize your cost of living in New Zealand. Second-hand old books instead of purchasing a new book, or you can switch to digital books and notes.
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
                <span className='text-gradient'> Help with Living Costs?</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs font-light py-3'>Yes, absolutely. Many Indian banks and financial companies allow you to include living expenses in your education loan, along with tuition fees.</p>
                <p className='md:text-sm text-xs font-semibold '>This means you can cover:</p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 max-w-full justify-between">
                        {[
                            "Rent",
                            "Groceries",
                            "Travel",
                            "Health insurance",
                            "Even emergencies"
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs text-nowrap">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <CTAButton description=' Not sure where to start? Our loan experts are here to guide you — no fees, no pressure.' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
