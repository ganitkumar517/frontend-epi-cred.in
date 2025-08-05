import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const ChooseBank = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className='flex flex-col gap-6  mt-6'>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                How to Choose the Right Bank <span className='text-gradient'> for Your Education Loan? </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Every individual has different financial conditions and requirements. These are the basic things you should keep in mind when deciding on an education loan: </p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Low-income families should prioritize banks with minimal income requirements and higher coverage
                        </p>,
                        <p>
                            If you are thinking of studying abroad, you should look for lenders who give better forex support and higher loan amounts
                        </p>,
                        <p>
                            Students who are going for an MBA or a professional degree should choose a bank that has a lower interest rate and a longer repayment tenure
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs font-bold">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                <p className='md:text-sm text-xs font-light  max-w-full  w-full text-center md:text-left'>
                    Use our comparison tool to match your goals with the right bank offering
                </p>

                <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-[200px] py-2 px-10 rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient text-xs md:text-sm'

                    >
                        Compare Now
                    </p>
                </button>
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

export default ChooseBank