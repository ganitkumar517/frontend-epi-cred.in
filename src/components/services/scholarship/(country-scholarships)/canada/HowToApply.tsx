import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../../../public/images/impact_number_image.webp'
import Image from 'next/image';
import Description from '../common/Description';

export default function HowToApply() {
    const steps = [{
        description: "You should begin your search early. At least 4 months in advance and proper research can help you reduce that high amount."
    },
    {
        description: "For many scholarships, you will need to submit a CV, LORs and SOP. Make sure you connect the dots to strengthen your chances. "
    },
    {
        description: "Always set reminders because these scholarships have certain deadlines and you don’t want to miss the opportunity. "
    },

    ];

    return (
        <div className="mt-12 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9 md:py-16">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    How to Find and <span className="text-gradient">Apply for Scholarships</span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    Finding the right scholarship requires research and planning. Here are some tips to ease the process:
                </p>


                <div className="mt-6 space-y-6 ">
                    {steps.map((step, index) => (
                        <div key={index} className="flex items-start gap-2">
                            <span className="mt-1 bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full ">
                                <CheckIcon style={{ fontSize: '16px' }} className='w-5 h-4' />
                            </span>
                            <p className="text-xs md:text-sm font-light pl-2">
                                <p className='text-xs md:text-sm font-light'>{step.description}</p>
                            </p>
                        </div>
                    ))}
                    <Description description='You can also use EpiCred’s scholarship section to get information about various scholarships. You will find all the details from eligibility to deadline. ' />
                </div>
            </div>
            <div className='hidden md:flex items-end justify-end md:-mb-44 -mb-40'>
                <Image src={ImpactImage} alt="Impact Number Image" />
            </div>
        </div>
    );
}
