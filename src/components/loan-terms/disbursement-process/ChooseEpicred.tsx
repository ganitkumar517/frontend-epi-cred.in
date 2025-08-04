import React, { useState } from "react";
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const ChooseEpicred = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    return (
        <div className="flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20  ">
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                Choose EpiCred for
                <span className="text-gradient"> Your Education Loan</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Now, many students face challenges while they try to take an education loan. This is because it is something new to them and understanding different terms and conditions can be exhausting. This is very common and that is where EpiCred can help you.
            </p>
            <p className="md:text-sm text-xs  font-light">
                We have already partnered with many banks and NBFCs such as SBI, Avanse, IDFC First Bank, Auxilo, Credila, and many more. We will help you find the best education loan for you based on your profile. Additionally, we will take care of everything from the documentation to disbursement, and you do not even need to spend a single penny on this. Our loan advisors will help you with every step.
            </p>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        If you’re ever confused or not sure what to do, just ask someone for help. You can always call or text an EpiCred advisor or counselor—they’re there to guide you. EpiCred has helped thousands of students get advice on education loans and studying abroad. Whether you talk to someone directly or just get the information you need, it’s a great place to start your journey.
                    </p>
                    <a href="#form">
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
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    );
};

export default ChooseEpicred;