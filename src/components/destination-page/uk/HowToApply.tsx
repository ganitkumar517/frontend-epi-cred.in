import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../public/images/impact_number_image.webp'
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
        title: "Step 1: Submit a Quick Application",
        description: "Fill in basic details about course, country/university (if abroad), and funding needs through our easy form.",
    },
    {
        title: "Step 2: Connect with Your Dedicated Loan Expert",
        description: "Our education loan expert will personally reach out to understand your goals, financial background, and preferences, so we can guide your better. ",
    },
    {
        title: "Step 3: Get Help with Your Documentation",
        description: "No more confusion, we’ll help you prepare and organize all necessary documents for your application, including co-applicant and collateral details(if needed). "
    },
    {
        title: "Step 4: Find the Best Loan offers ",
        description: "We are partnered with top banks and NBFCs we’ll match you with multiple loan options with lower interest rates, relaxed terms, and faster processing"
    }
    ];

    return (
        <div className=" p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    Application Process for Indian Students:   <span className="text-gradient"> Education Loan to Study in the United Kingdom</span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    Once you get your offer letter, start applying for the loan as soon as possible because it may take you time to gather all the required documents to be provided for approval.
                </p>

                <div className="mt-6 space-y-6 ">
                    {steps.map((step, index) => (
                        <div key={index} className="flex items-start gap-2">
                            <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                <CheckIcon style={{ fontSize: '16px' }} />
                            </span>
                            <p className="text-xs md:text-sm font-light pl-4">
                                <span className="font-bold mr-2">{step.title}</span>
                                <p className='text-xs md:text-sm font-light'>{step.description}</p>
                            </p>
                        </div>
                    ))}
                </div>
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-6'>
                    <p className='md:text-sm text-xs font-light  max-w-full xl:max-w-[350px] md:max-w-[550px] w-full text-center md:text-left'>
                        Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient text-xs md:text-sm'

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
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
    );
}
