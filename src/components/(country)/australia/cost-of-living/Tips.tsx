import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Tips = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Make Your
                <span className='text-gradient'> Budget Work for You </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <p className="md:text-sm text-xs  py-3">Here are some practical, student-tested ideas:</p>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>
                                Cook at home — it’s healthier and cheaper
                            </p>,
                            <p>
                                Use second-hand books or digital copies.
                            </p>,
                            <p>
                                Look out for student discounts — many shops, cinemas, and cafes offer them.
                            </p>,
                            <p>
                                Split bills and groceries with flatmates
                            </p>,
                            <p>
                                Track your spending with apps like Fudget or Goodbudget.
                            </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="md:text-sm text-xs  py-3">And don’t be afraid to say no to unnecessary outings — you’ll thank yourself later!</p>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Can Education Loans
                <span className='text-gradient'> Help with Living Costs?</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs font-light py-3'>Yes, absolutely. Many Indian banks and financial companies allow you to include living expenses in your education loan, along with tuition fees.</p>
                <p className='md:text-sm text-xs font-semibold '>This means you can cover:</p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Rent",
                            "Groceries",
                            "Health Insurance",
                            "Travel",
                            "Even emergencies"
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <CTAButton description='Not sure where to start? Our loan experts are here to guide you — no fees, no pressure.' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />
            </div>
        </div>
    )
}

export default Tips
