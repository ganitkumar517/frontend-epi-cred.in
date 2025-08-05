import React from 'react'
import Image from 'next/image'

const OurPartners = () => {
    const cardData = [
        {
            imageSrc: "/banks/avanse.png",
            title: "Avanse Education Loan",
            description: [
                "For Indian students studying in India or abroad ",
                "Co-applicant with stable income is usually required ",
                "Supports non-traditional courses like animation or design ",
                "Accepts loans for part-time or online global programs"
            ],
            color: '#FFF0F1'
        },
        {
            imageSrc: "/banks/incred.png",
            title: "InCred Education Loan",
            description: [
                "Available for higher education in India and abroad ",
                "Requires a co-applicant with steady income ",
                "Offers flexible repayment during the study period ",
                "Considers future earning potential, not just current income"
            ],
            color: '#FAEBFF'
        },
        {
            imageSrc: "/banks/credila.png",
            title: "Credila Education Loan",
            description: [
                "For Indian nationals pursuing full-time studies ",
                "Admission to recognized colleges is mandatory ",
                "Offers pre-visa disbursement for study abroad ",
                "Custom loans based on university and country"
            ],
            color: '#FFF4EB'
        },
        {
            imageSrc: "/banks/auxilo.png",
            title: "Auxilo Education Loan",
            description: [
                "For undergraduate and postgraduate programs ",
                "Co-applicant required, preferably with income in India ",
                "Covers full cost of education, including living ",
                "Supports second-time study abroad students"
            ],
            color: '#FFF0F1'
        },
        {
            imageSrc: "/banks/prodify.png",
            title: "Prodigy Education Loan",
            description: [
                "For international master’s students at select universities ",
                "No co-applicant or collateral needed ",
                "Based on future earning potential, not credit score ",
                "Supports 100% financing in USD or EUR"
            ],
            color: '#EBF3FF'
        },
        {
            imageSrc: "/banks/icici.png",
            title: "ICICI Education Loan",
            description: [
                "For students admitted to the listed global universities ",
                "Requires an Indian co-applicant with financial documents ",
                "Quick sanction for top-tier institutes ",
                "Offers higher loan limits for STEM programs in the U.S."
            ],
            color: '#EBF3FF'
        },
        {
            imageSrc: "/banks/idfc.png",
            title: "IDFC Education Loan",
            description: [
                "For Indian students pursuing UG or PG courses ",
                "Co-applicant mandatory for unsecured loans ",
                "Fast-tracked process for select institutes ",
                "Offers top-up loan options for second year abroad"
            ],
            color: '#FFF0F1'
        }
    ]

    return (
        <div className=' flex flex-col gap-6'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Eligibility Criteria of <span className='text-gradient'>Our Partners</span>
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

export default OurPartners;

