import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormCountry from '@/components/common/ClaimFormCountry';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const CancelEducation = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Can You Cancel Your
                <span className='text-gradient'> Education Loan After Disbursement? </span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs  font-light '>
                While it is possible to cancel your education loan after disbursement, the process is quite complex. The bank won't accept the cancellation request easily. There are some specific circumstances in which a bank or NBFC may accept your cancellation request. These conditions are:
            </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>If you make up your mind to drop your course</p>,
                            <p>If the institute you were going to study at closes its operations due to any unforeseen circumstances </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <p className=' text-justify  md:text-sm text-xs  font-light pt-6 '>Please keep the following things in mind:</p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "If you decide to cancel your education loan after disbursement, you must repay the full interest amount with any additional charges and interest accrued (if any)",
                            "Some fees, such as processing fees, are generally non-refundable. This means that you won't get a refund for these types of expenses even if you cancel your education loan post-disbursement",
                            "Many lenders offer a short lock-in period during which you can cancel your education loan, and you won't be charged any interest or cancellation fees. This period is usually between 3 and 14 days.",
                            "Since most lenders send the funds directly to the university, cancellation may require coordination between the lender and the institution.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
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
                        <a href='#form'>
                            <button

                                className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg cursor-pointer hover:scale-105 transition-custom'
                            >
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

            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />

        </div>
    )
}

export default CancelEducation
