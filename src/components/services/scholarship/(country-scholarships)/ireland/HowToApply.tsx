import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../../../public/images/impact_number_image.webp'
import Image from 'next/image';
import Description from '../common/Description';

export default function HowToApply() {
    const steps = [{
        description: "Explore the scholarship from verified portals like EpiCred, Government Portals, University specific Portals. "
    },
    {
        description: "Always set reminders because these scholarships have certain deadlines and you don’t want to miss the opportunity. "
    },
    {
        description: "Apply early and collect all your documents before applying for the scholarship."
    },
    {
        description: "Prepare well to customize SOPs to LORs, so the chance of selection gets higher. "
    }
    ];

    return (
        <div className="mt-12 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9 md:py-16">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    How to Find and <span className="text-gradient">Apply for Scholarships</span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    Looking for scholarships for higher education? Here’s step-by-step guide to help you find and apply the right scholarship:
                </p>
                <div className="mt-6 space-y-6 ">
                    {steps.map((step, index) => (
                        <div key={index} className="flex items-start gap-2">
                            <span className=" bg-[#0066FF] text-white w-5 h-5 flex items-center justify-center rounded-full ">
                                <CheckIcon style={{ fontSize: '16px' }} className='w-5 h-4' />
                            </span>
                            <p className="text-xs md:text-sm font-light pl-2">
                                <p className='text-xs md:text-sm font-light'>{step.description}</p>
                            </p>
                        </div>
                    ))}
                    <Description description='Discover 100+ scholarships with EpiCred and fund your future today. ' />
                </div>
            </div>
            <div className='flex items-end justify-end md:-mb-44 -mb-40'>
                <Image src={ImpactImage} alt="Impact Number Image" />
            </div>
        </div>
    );
}
