import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const TopLenders = () => {
    const cardData = [
        {
            imageSrc: ExaminationFee,
            title: "Private Banks:",
            description: (
                <ul className="list-none space-y-4">
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/icici_mnumrj.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> ICICI Bank
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/axis_ihlc5f.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Axis Bank
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/hdfc_btkzfo.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> HDFC Bank
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281480/sbi_qyebq1.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> SBI Global Ed-Vantage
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
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/credila_fyws6w.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> HDFC Credila
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281480/incred_kcdq3p.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> InCred
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/auxilo_i7ef4f.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Auxilo
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/avanse_phtlgr.png"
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
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/prodify_ohdgbz.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Prodigy Finance (ideal for students with strong future income potential)
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281481/mpower_gua98u.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> MPOWER Financing (for U.S. and Canadian universities)
                    </li>
                </ul>
            ),
            color: '#FFF4EB'
        },
    ]

    return (
        <div className='flex flex-col gap-6  lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Top Lenders Offering Education Loans      <span className='text-gradient'>  without Collateral? </span>
            </h2>

            <div className="    ">
                <div className='flex flex-row lg:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 border border-[#E6E6E6] pb-4  rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA]  cursor-default hover:!rounded-xl  '
                        >
                            <div className="flex justify-between items-center px-3 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs  text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                                <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                            </div>
                            <p className='md:text-sm text-xs text-[#505050]  text-justify p-4   '>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TopLenders;

