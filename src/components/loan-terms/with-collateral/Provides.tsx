import React from 'react'
import Tuition from '../../../../public/icons/public.png'
import ExaminationFee from '../../../../public/icons/private.png'
import Travel from '../../../../public/icons/nbfcs.png'
import PreAdmission from '../../../../public/icons/lenders.png'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const Provides = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "Public Banks: ",
            description: (
                <ul className="list-none space-y-4">
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="/banks/sbi.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> SBI Global Ed-Vantage
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="/banks/baroda.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Bank of Baroda
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="/banks/union.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span>Union Bank of India
                    </li>
                </ul>
            ),
            color: '#FFF0F1'
        },
        {
            imageSrc: ExaminationFee,
            title: "Private Banks:",
            description: (
                <ul className="list-none space-y-4">
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/icici.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> ICICI Bank
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/axis.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Axis Bank
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/hdfc.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> HDFC Bank
                    </li>
                </ul>
            ),
            color: '#FAEBFF'
        },
        {
            imageSrc: Travel,
            title: "NBFCs:",
            description: (
                <ul className="list-none space-y-4">
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/credila.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> HDFC Credila
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/incred.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> InCred
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/auxilo.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Auxilo
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/avanse.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Avanse
                    </li>
                </ul>
            ),
            color: '#FFF4EB'
        },
        {
            imageSrc: PreAdmission,
            title: "International Lenders:",
            description: (
                <ul className="list-none space-y-2">
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="/banks/not.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Not applicable (most international lenders are unsecured)
                    </li>
                </ul>
            ),
            color: '#FFF4EB'
        },
    ]

    return (
        <div className='flex flex-col gap-6 justify-center lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Who Provides Education Loans <span className='text-gradient'>with Collateral?</span>
            </h2>

            <div className="flex flex-col ">
                <div className='flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 '>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
                        >
                            <div className="flex justify-between items-center px-3 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                                <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                            </div>
                            <div className='md:text-sm text-xs text-[#505050] text-justify p-3 w-full'>
                                {card.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Provides;