import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../public/images/impact_number_image.webp'
import Image from 'next/image';
import { useState } from 'react';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";


export default function HowToApply() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const steps = [{
        title: "Step 1: Enter the course duration, loan amount, interest rate, and loan tenure",
        description: "Fill in basic details about course, country/university (if abroad), and funding needs through our easy form.",
    },
    {
        title: "Step 2: Add details about your moratorium period",
        description: "Our education loan expert will personally reach out to understand your goals, financial background, and preferences, so we can guide your better. ",
    },
    {
        title: "Step 3: Once you input these details, our calculator provides you with a comprehensive graph and numerical breakdown",
        description: "No more confusion, we’ll help you prepare and organize all necessary documents for your application, including co-applicant and collateral details(if needed). "
    },
    ];

    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:my-6 md:my-3 '>
                How EpiCred’s  <span className="text-gradient"> Loan Repayment Calculator Helps?</span>
            </h2>
            <p className="text-xs md:text-sm font-light my-6">
                Our Loan Repayment Calculator is a comprehensive tool designed to help you accurately estimate your student loan repayment based on your specific loan terms.
            </p>
            <div className=" p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden  py-9">
                <div className='w-full gap-6 flex flex-col justify-evenly'>


                    <div className="mt-6 space-y-6 ">
                        {steps.map((step, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                    <CheckIcon style={{ fontSize: '16px' }} />
                                </span>
                                <p className="text-xs md:text-sm font-light pl-4">
                                    <span className="font-bold mr-2">{step.title}</span>

                                </p>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs md:text-sm font-light">The calculator displays your monthly EMI and highlights how factors like the grace period, course duration, and moratorium affect your overall repayment. This helps you stay financially prepared and avoid surprises.</p>
                    <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-6'>
                        <p className='md:text-sm text-xs font-light  max-w-full xl:max-w-[350px] md:max-w-[550px] w-full text-center md:text-left'>
                            Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans
                        </p>

                        <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient text-xs md:text-sm'

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </div>
                </div>
                <div className='hidden md:flex items-end justify-end md:-mb-44 -mb-40'>
                    <Image src={ImpactImage} alt="Impact Number Image" />
                </div>
                <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize='Education Loan'
                    onClickName="lenders Education Loan"
                    leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
                />
            </div>
        </div>

    );
}
