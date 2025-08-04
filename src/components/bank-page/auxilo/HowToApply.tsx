import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../public/images/impact_number_image.webp'
import Image from 'next/image';

export default function HowToApply() {
    const steps = [
        "Fill out your personal details",
        "Request a free one-on-one consultation with our experts",
        "Get a callback in no time.",
    ];

    return (
        <div className="mt-16 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    How to apply for an <span className="text-gradient">Auxilo education loan via EpiCred?</span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    Apply to Auxilo for a costomised education loan at a competitive interest rate today with EpiCred. Our financial experts guarantee a hassle-free experience. We strive to provide you the best deal available and provide you speedy service.
                </p>
                <p className="text-xs md:text-sm font-light">
                    You can start your application in these three easy steps today :
                </p>

                <div className="mt-6 space-y-6 border-l-2 border-gray-300 pl-4">
                    {steps.map((step, index) => (
                        <div key={index} className="relative">
                            <span className="absolute -left-[26px] top-0 bg-green-500 text-white w-5 h-5 flex items-center justify-center rounded-full p-1">
                                <CheckIcon style={{ fontSize: '16px' }} />
                            </span>
                            <p className="text-xs md:text-sm font-light pl-4">
                                <span className="font-bold mr-2">Step {index + 1}:</span> {step}
                            </p>
                        </div>
                    ))}
                </div>
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-6'>
                    <p className='md:text-sm text-xs font-light  max-w-full xl:max-w-[350px] md:max-w-[550px] w-full text-center md:text-left'>
                        Structure the best deal available in no time. Talk to our financial experts today and start your dream academic career today!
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
        </div>
    );
}
