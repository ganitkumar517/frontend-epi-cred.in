import CheckIcon from '@mui/icons-material/Check';
import { useState } from 'react';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

export default function Step() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const steps = [{
        title: "Step 1: Fill out your personal information",
        description: "Connect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs."
    },
    {
        title: "Step 2: Request a free one-on-one consultation",
        description: "We will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected."
    },
    {
        title: "Step 3: Our experts will call you back in no time.",
        description: "We have partenered with Prodigy Finance and we help you access loans with lower interest rates and student-friendly repayment terms."
    },

    ];

    return (
        <div className=" p-4 flex flex-col xl:flex-row gap-16 bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF] overflow-hidden px-4 md:px-10 xl:px-20 py-9">
            <div className='w-full gap-6 flex flex-col justify-evenly'>
                <h2 className="text-xs md:text-base font-bold">
                    Step-by-step  <span className="text-gradient"> Loan Guidance for United Kingdom </span>
                </h2>
                <p className="text-xs md:text-sm font-light">
                    In three easy steps start your education loan application today with EpiCred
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
                        Still feeling confused about everything? Not to worry! EpiCred is here to guide you through this financial journey.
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
