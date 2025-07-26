import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCover = () => {
    return (
        <div>
            <div className='  mt-12'>
                <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                    What Expenses Are Covered by
                    <span className='text-gradient'> Prodigy Finance Education Loans?</span>
                </h2>
                <div className='lg:px-20 md:px-10 px-4 '>
                    <p className=' text-justify  md:text-sm text-xs  font-light py-6'>
                        Prodigy Finance study loans cover most of the expense of studying abroad, like 100% of the cost of attendance as determined by your university. The loan can be used for specifically:
                    </p>
                </div>
                <div className='lg:px-20 md:px-10 px-4 pv-4'>
                    <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                        <p className='md:text-base text-xs font-bold py-4'>Co-signer Loans (For Indian Residents)</p>
                        <div className="grid grid-cols-1 md:grid-cols-3  gap-4">
                            {[
                                "Tuition Fees",
                                "Living Expenses",
                                "Study Materials"
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='px-4 lg:px-20 mt-6'>
                    <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                        <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                            Need help getting a Prodigy Finance Education Loan? Contact us today for expert guidance and a hassle-free loan process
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
        </div>
    )
}

export default ExpenseCover
