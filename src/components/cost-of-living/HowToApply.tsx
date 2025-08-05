'use client'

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
    const steps = [
        {
            title: (
                <>
                    <span className="font-bold">Step 1:</span> Go to the tool and select the living calculator, and add basic details like Name, Email, and Phone.
                </>
            ),
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 2:</span> Select the Country and select the city of your choice.
                </>
            ),
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 3:</span> Choose the accommodation from the given options, like- On campus, Shared Apartment with roommates, Private Apartment, etc. Other than this, you may also answer where you would like to live etc.
                </>
            ),
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 4:</span> In this step, you must give an answer related to your lifestyle, like what type of restaurant you visit & how frequently you eat out each week.
                </>
            ),
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 5:</span> Select the most suitable option for the mode of commute to your university.
                </>
            ),
        },
        {
            title: (
                <>
                    <span className="font-bold">Step 6:</span> Answer the miscellaneous questions, and you will get the cost of living in any country.
                </>
            ),
        },
    ];

    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center  '>
                Cost of living  <span className="text-gradient"> Comparison tool Process:</span>
            </h2>
            <p className="text-xs md:text-sm font-light my-6">
                A simple 6-step process makes your life easier. Try this cost-of-living comparison tool for your budget estimation.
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
                                    <span className=" mr-2">{step.title}</span>

                                </p>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs md:text-sm font-bold">The tool answers not only in the Indian currency but also easily interchange between different currencies / convert to. It also includes visualizations like pie charts to simplify your expenditure breakdown. Now you are ready to check out this tool and get an idea about the financial budget of studying abroad and compare it to other universities or colleges.</p>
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
