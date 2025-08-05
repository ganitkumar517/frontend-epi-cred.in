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
        title: <><span className='font-bold'>Step 1:</span> Enter the Local currency and the currency you want to convert & add your amount.</>
    },
    {
        title: <><span className='font-bold'>Step 2:</span> Click Convert value, and you will get your results.",</>
    },
    ];

    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center  '>
                How does <span className="text-gradient"> it work?</span>
            </h2>
            <p className="text-xs md:text-sm font-light my-6">
                The Currency Converter works in 2 steps. Here are the steps given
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
                    <p className="text-xs md:text-sm font-bold">Following these two quick steps can help you create a more accurate budget estimate. </p>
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
