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
        title: "Step 1: Fill Out the Pre-Assessment Form",
        description: "Visit our website and fill out a short form."
    },
    {
        title: "Step 2: Document Collection and Evaluation",
        description: "Our loan expert will get in touch and collect required documents to assess your profile."
    },
    {
        title: "Step 3: Loan Matching",
        description: "Based on your profile, we connect you with lenders who can provide loans without a co-applicant"
    },
    {
        title: "Step 4: Application Submission",
        description: "We help you submit your application to the right lender with the best terms. We are already partnered with top lenders."
    },
    {
        title: "Step 5: Approval and Disbursement",
        description: "Once approved, the loan is disbursed directly to your university or as per the required schedule. We will expedite the loan processing time."
    }
    ];

    return (
        <div className="mt-12 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="md:text-xl lg:text-2xl text-base font-bold">
                    How to Apply for an  <span className="text-gradient">Education Loan Without a Co-Applicant</span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    It is not easy to apply for an education loan as you need to understand different terms and jargon related to it. There may be confusion regarding which is best for you, and that is where EpiCred can help you. We have expertise in helping students get the best education loan according to their needs. We will help you in this from the start to loan disbursement. You just need to follow these basic steps:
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
            <div className='flex items-end justify-end md:-mb-44 -mb-40'>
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
