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
            title: "Tip 1:  Use Your Grace Period Smartly",
            description: [
                "You usually get a few months after graduation before EMIs start. Don’t waste that time. Start budgeting, build a savings buffer, and look for a stable income. This helps you hit the ground running when repayments kick in."
            ]
        },
        {
            title: "Tip 2:  Set Up Auto-Debit",
            description: [
                "Link your bank account to your loan and enable auto-debit. It’s the easiest way to make sure you never miss an EMI. No late fees. No stress. "
            ]
        },
        {
            title: "Tip 3:  Know Your Tax Benefits",
            description: [
                "If you’re paying interest on your education loan, you can claim it under Section 80E of the Indian Income Tax Act. That means you save on taxes while repaying your loan. Every bit counts."
            ]
        },
        {
            title: "Tip 4:  Talk to Your Lender if You’re Struggling",
            description: [
                "If your finances take a hit—job loss, medical emergency, or anything else—reach out to your lender. Don’t wait. They may offer easier repayment plans or short-term relief options."
            ]
        },
        {
            title: "Tip 5:  Check Your Loan Statement Often",
            description: [
                "If your finances take a hit—job loss, medical emergency, or anything else—reach out to your lender. Don’t wait. They may offer easier repayment plans or short-term relief options."
            ]
        }
    ];

    return (
        <div>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3">
                Study Loan EMI Tips <span className="text-gradient"> for First-Time Borrowers </span>
            </h2>
            <p className="text-xs md:text-sm font-light mt-4">
                Follow these tips for a stress-free loan experience.
            </p>
            <div className='bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF  py-9 mt-6'>

                <div className=" p-4 flex flex-col xl:flex-row items-start gap-16 ] overflow-hidden  ">
                    <div className='w-full gap-6 flex flex-col justify-evenly'>
                        <div className="mt-6 space-y-6 ">
                            {steps.map((step, index) => (
                                <div key={index}>
                                    <p className="font-bold mr-2 text-xs md:text-sm py-4">{step.title}</p>
                                    <div className="flex items-start gap-2">
                                        <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                            <CheckIcon style={{ fontSize: '16px' }} />
                                        </span>
                                        <div className="flex flex-col pl-4">
                                            {step.description.map((desc, i) => (
                                                <span key={i} className="text-xs md:text-sm font-light flex items-center">
                                                    {desc}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                            ))}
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
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-5 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                    <div className='max-w-full  w-full text-center md:text-left'>
                        <p className='font-bold py-4 text-sm'>Get Your Education Loan Without Any Struggle</p>
                        <p className=' text-xs font-light'  >
                            Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                        </p>

                    </div>

                    <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-[150px] py-2  rounded-lg'>
                        <p
                            className='font-bold text-center text-gradient text-xs md:text-sm'

                        >
                            Click Here
                        </p>
                    </button>
                </div>
            </div >
        </div>

    );
}
