import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormCountry from '@/components/common/ClaimFormCountry';

const TipsGet = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Get the
                <span className='text-gradient'> Best Education Loan Interest Rate </span>
            </h2>


            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>You should apply early and compare lenders</p>,
                        <p>Maintain a good CIBIL score (for both student & co-applicant) </p>,
                        <p>You should go with a reputed institution to qualify for lower-risk pricing</p>,
                        <p>Check if floating or fixed interest rates are better for your situation</p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <CheckCircleIcon className="text-[#0066FF] mt-1" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className=' text-justify  md:text-sm text-xs  font-light '>
                While it is possible to cancel your education loan after disbursement, the process is quite complex. The bank won’t accept the cancellation request easily. There are some specific circumstances in which a bank or NBFC may accept your cancellation request. These conditions are:
            </p>
            <p className=' text-justify  md:text-sm text-xs  font-semibold '>We are official partners with leading banks and NBFCs, which allows us to: </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Provide end-to-end support from selecting the right lender to handling all the paperwork",
                        "Expedite the process with faster approvals and disbursals through our direct lender connections",
                        "Assist with documentation, co-applicant queries, collateral requirements, and everything in between",
                        "Offer personalized, unbiased advice so you make the right choice for your future",
                        "All of this is 100% free of cost"
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <CheckCircleIcon className="text-[#0066FF] mt-1" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans
                    </p>

                    <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                        <p
                            className='font-bold text-center text-gradient '

                        >
                            Talk To Our Expert
                        </p>
                    </button>
                </div>
            </div>
        </div>


    )
}

export default TipsGet
