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
                    <p className="md:text-sm text-xs font-semibold py-3">Here are tips to manage the cost of living in Canada</p>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>
                                You must choose the budget-friendly cities like Winnipeg, Moncton, Regina, etc., for the affordable cost of living in Canada. Metro cities like Toronto, Vancouver, etc., are more expensive compared to other places.
                            </p>,
                            <p>
                                Students should plan their monthly budget effectively and update their expenses regularly to check and avoid spending.
                            </p>,
                            <p>
                                Use used books, stationery, and second-hand furniture if needed, and always check for special student deals and discounts, and save for a surprise financial burden.
                            </p>,
                            <p>
                                Always choose on-campus accommodation to save your money because on-campus accommodation is much cheaper than off-campus accommodation.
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
                <p className='md:text-sm text-xs font-light py-3'>Generally, the education loan can cover the tuition and cost of living expenses, including flight, medical, and visa expenses. Before applying for the education loan must check the benefits and the comprehensive coverage of the education loan to get a better idea.</p>
                <p className='md:text-sm text-xs font-semibold '>Here is the list of expenses generally covered by the education loan,</p>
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
                <CTAButton description='Click to explore the perfect loan option for studying in Canada. Take the First step toward studying in Canada hassle-free.' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
