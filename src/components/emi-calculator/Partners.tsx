import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const Partners = () => {
    const cardData = [
        {
            imageSrc: "/banks/avanse.png",
            title: "Avanse Education Loan",
            description: [
                "User-friendly tool for quick monthly EMI estimates.",
                "Just enter loan amount, interest rate, and tenure ",
                "Helps you plan your repayments with clarity"
            ],
            color: '#FFF0F1'
        },
        {
            imageSrc: "/banks/incred.png",
            title: "InCred Education Loan",
            description: [
                "Simple calculator to check your monthly outflow ",
                "Get instant results after filling basic details ",
                "Helps compare EMI across different loan"
            ],
            color: '#FAEBFF'
        },
        {
            imageSrc: "/banks/credila.png",
            title: "Credila Education Loan",
            description: [
                "Built specifically for education loans.",
                "Shows interest and principal breakup clearly ",
                "Supports grace period and step-up options"
            ],
            color: '#FFF4EB'
        },
        {
            imageSrc: "/banks/auxilo.png",
            title: "Auxilo Education Loan",
            description: [
                "Quick estimates for different loan tenures ",
                "Adjust values to suit your repayment plan ",
                "Download or view your full repayment schedule"
            ],
            color: '#FFF0F1'
        },
        {
            imageSrc: "/banks/prodify.png",
            title: "Prodigy Education Loan",
            description: [
                "Made for global students with foreign currency loans ",
                "Real-time EMI in USD with flexible inputs ",
                "Lets you see effect of prepayments and rate changes"
            ],
            color: '#EBF3FF'
        },
        {
            imageSrc: "/banks/icici.png",
            title: "ICICI Education Loan",
            description: [
                "Made for global students with foreign currency loans ",
                "Real-time EMI in USD with flexible inputs ",
                "Lets you see effect of prepayments and rate changes"
            ],
            color: '#FFF4EB'
        },
        {
            imageSrc: "/banks/idfc.png",
            title: "IDFC Education Loan",
            description: [
                "Instant EMI breakdown with minimal input ",
                "Clear view of monthly outgo and total cost ",
                "Great for comparing multiple repayment options"
            ],
            color: '#FFF0F1'
        },
        {
            imageSrc: "/banks/union.png",
            title: "Union Bank Education Loan",
            description: [
                "Basic yet effective EMI estimation tool ",
                "Enter amount, rate, and time to get EMI ",
                "Good for early planning and budgeting"
            ],
            color: '#FAEBFF'
        }
    ]

    return (
        <div className=' flex flex-col gap-6'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                <span className='text-gradient'>Our Partners</span>
            </h2>
            <div className="flex flex-col gap-6   ">
                <div className='flex flex-row   gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 '>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl '
                        >
                            <div className="flex justify-between items-center px-2 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs  text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                                <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                            </div>
                            <ul className='md:text-sm text-xs text-[#505050] text-justify px-2 list-disc pl-5'>
                                {card.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Partners;

