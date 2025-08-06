import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../../public/images/impact_number_image.webp'
import Image from 'next/image';

export default function HowToApply() {
    const steps = [{
        title: "Faster approvals ",
        description: "Connect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs."
    },
    {
        title: "Personalized eligibility check ",
        description: "We will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected."
    },
    {
        title: "End-to-end documentation help ",
        description: "We have partenered with Prodigy Finance and we help you access loans with lower interest rates and student-friendly repayment terms."
    },
    {
        title: "Pre-visa disbursement guidance",
        description: "Our entire service, from consultation to loan approval, is absolutely free. You focus on your future, we’ll handle the rest."
    }
    ];

    return (
        <div className="mt-12 p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    Why Choose EpiCred for Your <span className="text-gradient">Union Bank of India Education Loan</span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    Choose EpiCred to simplify and fast-track your Unoin Bank of India education loan process with expert guidance every step of the way. We will help you in the following ways:
                </p>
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
        </div>
    );
}
