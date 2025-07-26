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
                Government Subsidies That
                <span className="text-gradient"> Help Cover Margin Money</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                Some government schemes offer students subsidies or reduced margin money for education loans. Schemes like the Vidya Lakshmi Portal and the Pradhan Mantri Vidya Lakshmi Yojana can help eligible students finance or even reduce their margin money needs. So, by taking advantage of the schemes, you can reduce the margin money burden on education loans.
            </p>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center mt-6">
                Why
                <span className="text-gradient"> Choose EpiCred?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                At EpiCred, we assist students in understanding and managing the complexities of margin money in education loan. Whether you’re applying for a loan to study in India or abroad, we help you explore all available options, from government schemes to 0% margin loans. Our experts will assist you in selecting the proper education loan at free of cost
            </p>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans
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