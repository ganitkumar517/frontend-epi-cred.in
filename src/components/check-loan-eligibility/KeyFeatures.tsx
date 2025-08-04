import React from 'react'

const KeyFeatures = () => {
    const cardData = [
        {
            title: "Instant Eligibility Assessment",
            description: "The tool evaluates your profile against the criteria of various lenders, including banks, NBFCs, and international institutions, to determine your eligibility for education loans.",
            color: '#FFF0F1'
        },
        {
            title: "Time-Saving Comparisons",
            description: "Instead of visiting multiple lenders or filling out numerous applications, you can compare loan options based on your profile in a matter of minutes.",
            color: '#FAEBFF'
        },
        {
            title: "Informed Decision-Making",
            description: "By understanding your eligibility and available options, you can make informed decisions about your education financing before submitting formal applications. ",
            color: '#FFF4EB'
        },
        {
            title: "Personalized Results",
            description: "The checker provides tailored results that consider your unique situation, helping you identify the most appropriate loan products.",
            color: '#FFF0F1'
        },
    ]

    return (
        <div className='mt-12 flex flex-col gap-6 '>
            <p className='md:text-sm text-xs font-light text-justify'>An Education Loan Eligibility Checker is an online tool designed to help students quickly assess their eligibility for education loans. By analyzing key factors such as academic performance, course selection, institution, financial background, and co-applicant details, the tool provides insights into which loan products are most suitable.</p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Key Features <span className='text-gradient'>  and Benefits</span>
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

export default KeyFeatures;

