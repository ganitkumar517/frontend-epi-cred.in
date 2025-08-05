'use client'

import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../public/images/impact_number_image.webp'
import Image from 'next/image';
import { useState } from 'react';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import { useRouter } from 'next/navigation';


export default function HowToApply() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const router = useRouter();

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const steps = [
        {
            title: (
                <>
                    <span className="font-bold">Step 1:</span> Fill in your contact details
                </>
            ),
            description: "Fill in basic details about course, country/university (if abroad), and funding needs through our easy form.",
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 2:</span> Select your study destination and university/college
                </>
            ),
            description: "Our education loan expert will personally reach out to understand your goals, financial background, and preferences, so we can guide your better. ",
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 3:</span> Choose program level, duration, and tuition fees
                </>
            ),
            description: "No more confusion, we’ll help you prepare and organize all necessary documents for your application, including co-applicant and collateral details(if needed). "
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 4:</span> Pick your accommodation type (hostel, private apartment, etc.)
                </>
            ),
            description: "No more confusion, we’ll help you prepare and organize all necessary documents for your application, including co-applicant and collateral details(if needed). "
        },
    ];

    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:my-6 md:my-3 '>
                EpiCred Cost of   <span className="text-gradient"> Studying Abroad Calculator</span>
            </h2>
            <p className="text-xs md:text-sm font-light my-6">
                Planning your study abroad expenses is now 10x easier! EpiCred’s free Cost Calculator lets you estimate your total annual cost with precision, and in less than 2 minutes.
            </p>
            <div className=" p-4 flex flex-col xl:flex-row items-center gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden  py-9">
                <div className='w-full gap-6 flex flex-col justify-evenly'>

                    <p className="text-xs md:text-sm font-bold">Here’s how it works:</p>
                    <div className="mt-6 space-y-6 ">
                        {steps.map((step, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                    <CheckIcon style={{ fontSize: '16px' }} />
                                </span>
                                <p className="text-xs md:text-sm font-light pl-4">
                                    <span className=" mr-2">{step.title}</span>
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="text-xs md:text-sm font-bold">Tell us: </p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>
                                How far do you plan to live from the university?
                            </p>,
                            <p>
                                How often do you eat out each week?
                            </p>,
                            <p>
                                What type of restaurants do you visit (fast food, casual, premium)?
                            </p>,
                            <p>
                                Your regular commute method (walking, cycle, bus, etc.)
                            </p>,
                            <p>
                                Add any miscellaneous expense
                            </p>,
                            <p>
                                Get your complete cost report along with a pie chart showing the percentage of each expense category
                            </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start md:gap-4 gap-2">
                                <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                    <CheckIcon style={{ fontSize: '16px' }} />
                                </span>
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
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
            <div className='flex flex-col justify-center items-center mt-12'>
                <button
                    className="shin bg-custom-effect p-2 w-full md:text-base text-sm lg:w-[600px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    onClick={() => router.push('/cost-of-studying-abroad')}
                >
                    Calculate Your Cost of Studying Abroad Now
                </button>
            </div>
        </div>

    );
}
