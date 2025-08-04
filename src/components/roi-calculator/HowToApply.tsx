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
            title: "Education Loan Details",
            description: [
                "Loan Amount Taken",
                "Rate of Interest (%)",
                "Loan Duration (Months)"
            ]
        },
        {
            title: "Self Contribution",
            description: [
                "Self-Funded Portion (INR)",
                "Scholarships and Grants (INR)"
            ]
        },
        {
            title: "Earnings During Study",
            description: [
                "Will you do a part-time job? (Yes/No)"
            ]
        },
        {
            title: "Education Details",
            description: [
                "Country of Study",
                "University Name",
                "Academic Marks & Background"
            ]
        },
        {
            title: "What You Get Instantly",
            description: [
                "A graph showing return over time",
                "Estimated break-even point",
                "Projected salary growth",
                "Loan repayment timeline"
            ]
        }
    ];

    return (
        <div>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3">
                How EpiCred’s   <span className="text-gradient"> ROI Calculator Works</span>
            </h2>
            <p className="text-xs md:text-sm font-light mt-4">
                Our ROI calculator is built to help you forecast your returns based on personalized inputs.
            </p>
            <div className='bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF  py-9 mt-6'>

                <div className=" p-4 flex flex-col xl:flex-row items-start gap-16 ] overflow-hidden  ">
                    <div className='w-full gap-6 flex flex-col justify-evenly'>
                        <div className="mt-6 space-y-6 ">
                            {steps.map((step, index) => (
                                <div key={index} className="flex items-start gap-2">
                                    <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                        <CheckIcon style={{ fontSize: '16px' }} />
                                    </span>
                                    <div className="flex flex-col pl-4">
                                        <span className="font-bold mr-2 text-xs md:text-sm">{step.title}</span>
                                        {step.description.map((desc, i) => (
                                            <span key={i} className="text-xs md:text-sm font-light flex items-center mt-4">
                                                <span className="mr-2">→</span>{desc}
                                            </span>
                                        ))}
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
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full  w-full text-center md:text-left'>
                        Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                    </p>

                    <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                        <p
                            className='font-bold text-center text-gradient text-xs md:text-sm'

                        >
                            Talk To Our Expert
                        </p>
                    </button>
                </div>
            </div >
        </div>

    );
}
