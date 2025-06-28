import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../../../public/images/impact_number_image.webp'
import Image from 'next/image';

export default function HowToApply() {
    const steps = [{
        description: <div><strong>Find the right scholarships: </strong> Look for scholarships that match your course, background, and goals. Make sure you meet the eligibility criteria before applying. </div>,
    },
    {
        description: <div><strong>Get your documents ready:</strong> You’ll usually need things like your mark sheets, a CV, a motivation letter (why you want the scholarship), recommendation letters, and proof of English or German skills. </div>,
    },
    {
        description: <div><strong>Apply Online:</strong> Most scholarships have their own websites or portals.Just go to the official site and fill out the application form.Upload your documents carefully.</div>,
    },
    {
        description: <div><strong>Attend Interviews:</strong> Some scholarships may require interviews or additional assessments. </div>,
    },
    {
        description: <div><strong>Await Results:</strong> Successful candidates will receive offer letters detailing the scholarship terms. </div>,
    }
    ];

    return (
        <div className="mt-12 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9 md:py-16">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    How to Find and <span className="text-gradient">Apply for Scholarships</span>
                </h2>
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
                </div>
            </div>
            <div className='hidden md:flex items-end justify-end md:-mb-44 -mb-40'>
                <Image src={ImpactImage} alt="Impact Number Image" />
            </div>
        </div>
    );
}
