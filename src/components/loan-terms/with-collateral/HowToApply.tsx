import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../public/images/impact_number_image.webp'
import Image from 'next/image';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import { useState } from 'react';


export default function HowToApply() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const steps = [{
        title: "Quick approvals  ",
    },
    {
        title: "Competitive interest rates ",
    },
    {
        title: "Ideal for UG/PG courses abroad",
    },
    ];

    return (
        <div className="mt-12 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="md:text-xl lg:text-2xl text-base font-bold">
                    Looking for an Education Loan   <span className="text-gradient">Without Collateral?   </span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    Get hassle-free funding for your higher studies abroad with zero collateral requirement.           </p>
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
                <p className="text-xs md:text-sm font-light">
                    Apply Now for a Collateral-Free Loan            </p>
                <a href='#form'>
                    <button
                        className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    >
                        Apply For Loan
                    </button>
                </a>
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
