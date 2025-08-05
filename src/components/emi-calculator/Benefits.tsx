import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const Benefits = () => {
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
                Benefits of an Education <span className='text-gradient'> loan EMI Calculator</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Benefits of using an Education loan EMI Calculator are given below:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            The EMI calculator helps with planning the monthly budget and gives you an estimate of how much money you need to repay.
                        </p>,
                        <p>
                            The tool is super easy, quick, and gets instant results.
                        </p>,
                        <p>
                            Generally, the normal calculator doesn’t include the moratorium period or grace period, but this education tool specializes in all these features.
                        </p>,
                        <p>
                            The EMI Calculator tool is available online; you can use it from anywhere and anytime, which makes this tool cost-effective and convenient for students.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                <p className='md:text-sm text-xs font-light  max-w-full  w-full text-center md:text-left'>
                    Know your EMI in seconds with EpiCred easy-to-use loan calculator.
                </p>

                <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-[150px] py-2  rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient text-xs md:text-sm'

                    >
                        Check Now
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

export default Benefits