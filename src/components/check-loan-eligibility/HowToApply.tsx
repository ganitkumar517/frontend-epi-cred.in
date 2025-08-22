import CheckIcon from '@mui/icons-material/Check';
import ImpactImage from '../../../public/images/impact_number_image.webp'
import Image from 'next/image';
import { useState } from 'react';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';



export default function HowToApply() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const router = useRouter()

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const steps = [
        {
            title: <span><span className="font-bold">Step 1:</span>  Personal Details</span>,
            description: [
                <span><span className="font-bold">Target Country:</span> Select your destination country</span>,
                <span><span className="font-bold">Target University:</span> Select your preferred university</span>,
                <span><span className="font-bold">Target Intake:</span> Choose your intake month/year</span>,
                <span><span className="font-bold">Admission Status:</span> Select your current admission status (e.g., Applied, Offer Received, Confirmed)</span>,
                <span><span className="font-bold">Target Course:</span> Enter the name of the course you are applying for</span>
            ]
        },
        {
            title: <span><span className="font-bold">Step 2:</span>  Academic Details</span>,
            description: [
                <span><span className="font-bold">10th Marks (%):</span> Enter your 10th grade percentage </span>,
                <span><span className="font-bold">12th Marks (%):</span> Enter your 12th grade percentage</span>,
                <span><span className="font-bold">Undergraduate Marks (%):</span> Enter your UG (undergraduate) percentage</span>,
                <span><span className="font-bold">Postgraduate Marks (%):</span> Enter your PG percentage</span>,
                <span><span className="font-bold">Convert GPA/CGPA to Percentage:</span> Clickable tool or link to calculator</span>,
                <div>
                    <p><span className="font-bold">Test Scores:</span> GRE, GMAT, Duolingo, IELTS , TOEFL</p>
                    <p>→ Optional: Enter scores for relevant tests, if available </p>
                </div>
            ]
        },
        {
            title: <span><span className="font-bold">Step 3:</span>  Financial Details</span>,
            description: [
                <span><span className="font-bold">Loan Amount:</span> Enter the total loan amount required</span>,
                <span><span className="font-bold">Loan Type:</span> Select your preferred university</span>,
                <span><span className="font-bold">Loan Tenure (in years):</span> Enter preferred loan duration</span>
            ]
        },
        {
            title: <span><span className="font-bold">Step 4:</span>  Your Eligibility Score</span>,
            description: [
                <div>
                    <p>Once you complete the form, you'll receive a score out of 10 along with a pie chart visualizing your profile strength. </p>
                    <p>From there, you can proceed to apply for a loan directly based on your score.</p>
                </div>
            ]
        },
    ];

    return (
        <div>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3">
                How the EpiCred’s Education  <span className="text-gradient"> Loan Eligibility Checker Works?</span>
            </h2>
            <p className="text-xs md:text-sm font-light mt-4">
                Getting an education loan doesn’t have to be complicated. With EpiCred’s Education Loan Eligibility Checker, you can quickly find out if you qualify for a loan. The process is simple, fast, and free, helping you make smarter choices about your financial future. Here's how it works:
            </p>
            <div className='bg-gradient-to-r from-[#F1F7FF] to-[#F6F3FF  py-9 mt-6'>

                <div className=" p-4 flex flex-col xl:flex-row items-center gap-16 ] overflow-hidden  ">
                    <div className='w-full gap-6 flex flex-col justify-evenly'>
                        <div className="mt-6 space-y-6 ">
                            {steps.map((step, index) => (
                                <div key={index}>
                                    <p className="font-bold mr-2 text-xs md:text-sm py-4">{step.title}</p>
                                    <div className="flex items-start gap-2">
                                        <div className="flex flex-col pl-4">
                                            {step.description.map((desc, i) => (
                                                <div key={index} className="flex items-start gap-4 py-2">
                                                    <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                                    <p className="md:text-sm text-xs">{desc}</p>
                                                </div>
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
                    />
                </div>
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-5 px-4 mx-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                    <div className='max-w-full  w-full text-center md:text-left'>
                        <p className='font-bold py-4 text-sm'>Get Your Education Loan Without Any Struggle</p>
                        <p className=' text-xs font-light'  >
                            Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                        </p>

                    </div>

                    <button onClick={() => router.push('/education-loan-eligibility-checker')} className='bg-white text-black w-full text-xs md:text-sm md:w-[150px] py-2  rounded-lg'>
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
