import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Tuition from '../../../../public/icons/public.webp'
import ExaminationFee from '../../../../public/icons/private.webp'
import Travel from '../../../../public/icons/nbfcs.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const TopBanks = () => {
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
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/idfc_dxftni.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> IDFC First Bank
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
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/leap_udrcqq.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Leap Finance
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/prodify_ohdgbz.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Prodigy Finance
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl"> <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281482/propelled_rmvx14.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Propelld
                    </li>
                </ul>
            ),
            color: '#FFF4EB'
        },
        {
            imageSrc: Tuition,
            title: "Public Banks: ",
            description: (
                <ul className="list-none space-y-4">
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281480/sbi_qyebq1.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> SBI Global Ed-Vantage
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281479/punjab_vfozdh.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Punjab National Bank
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/baroda_heewej.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span> Bank of Baroda
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281483/union_iiupyk.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span>Union Bank of India
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-2xl">  <Image
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756281478/bank_fjuznj.png"
                            alt=''
                            height={25}
                            width={25}
                            className="object-contain"
                        /></span>Bank of India
                    </li>
                </ul>
            ),
            color: '#FFF0F1'
        },
    ]
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Top Banks & NBFCs
                <span className='text-gradient'> Providing Loans for New Zealand</span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>There are two types of lenders who will provide you with an education loan for pursuing studies in New Zealand. They are Banks and NBFCs. Banks and NBFCs provide education loans under different schemes based on which the amount, interest rates, and other conditions might vary. In the below sections, you can see the leading lenders and their education loan policies.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Private or Public banks</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "They provide both secured and unsecured loans at competitive interest rates and flexible repayment terms.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>NBFCs (Non- Banking Finance options</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "They provide unsecured loans for students who cannot put up collateral.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="    ">
                <div className='flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl '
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
    )
}

export default TopBanks
