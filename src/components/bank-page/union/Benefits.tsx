import React from 'react'

const Benefits = () => {
    const cardData = [
        {
            title: "No Upper Limit (for Regular Schemes)",
            description: "Students can apply for loans based on actual requirements, without a strict cap (except in specific cases like NRI schemes).",
            color: '#FFF0F1'
        },
        {
            title: "Flexible Repayment Tenure",
            description: "Repay your loan over a period of up to 15 years after the moratorium.",
            color: '#FAEBFF'
        },
        {
            title: "Attractive Interest Rates",
            description: "Competitive interest rates with concessions for female students and those admitted to premier institutes.",
            color: '#FFF4EB'
        },
        {
            title: "Special Schemes for Premier Institutes",
            description: "Higher loan amounts and better terms for students admitted to top-ranking institutions.",
            color: '#FFF0F1'
        },
    ]

    return (
        <div className='mt-12 flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Benefits of Choosing  <span className='text-gradient'>  Union Bank of India for Education Loan</span>
            </h2>

            <div className="flex flex-col xl:justify-center xl:items-center ">
                <div className='flex flex-row   gap-14 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
                        >
                            <div className="flex justify-between items-center  h-20 py-4 px-3 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs  text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                            </div>
                            <p className='md:text-sm text-xs text-[#505050]  text-justify px-2   '>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Benefits;

