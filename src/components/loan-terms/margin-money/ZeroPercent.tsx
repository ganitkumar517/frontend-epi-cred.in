import React, { useState } from "react";
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";


const ZeroPercent = () => {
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
                0% Margin
                <span className="text-gradient"> Education Loans</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Some lenders, particularly NBFCs, offer 0% margin of education loans under specific conditions. These loans require no upfront contribution from the borrower. This makes them ideal for students who lack the funds to pay margin money. These education loans are often unsecured education loans.
            </p>
            <p className="md:text-sm text-xs  font-light">
                But 0% margin student loans can be subject to a little higher interest charges or extra processing fees. You must weigh the advantages of a zero margin against the loan's cost.
            </p>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-justify md:text-left'>
                        EpiCred has helped thousands of students get advice on education loans and studying abroad. Whether you talk to someone directly or just get the information you need, it’s a great place to start your journey.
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

export default ZeroPercent;