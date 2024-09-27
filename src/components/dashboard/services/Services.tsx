'use client'
import Image from 'next/image'
import React from 'react'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { ServicesData } from './constant';
import { usePathname, useRouter } from 'next/navigation';
import ContactFormDialog from '@/components/common/ContactFormDialog';

export default function Services() {
    const location = usePathname();
    const navigate = useRouter();

    return (
        <div className='mt-12 xl:pr-36 pb-10 lg:block flex justify-center items-center w-full flex-col'>
            <div className='text-2xl font-bold'>Services offered by us</div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8 mt-11 wow animate__animated animate__fadeInUp">
                {ServicesData.map((card, index) => (
                    <div key={card.id} >
                        {card.label === "Abroad Education Loan" ? (
                            <div
                                className={`rounded-2xl cursor-pointer wow animate__animated animate__fadeInUp relative py-6 px-10 hover:scale-105 transition-custom hover:shadow-large w-[180px] h-[200px] scale-95`}
                                style={card.bgStyle}
                                onClick={() => {
                                    navigate.push(location + card.onclick);
                                }}
                            >
                                <div className="flex flex-col justify-between h-full w-full">
                                    <div className="flex justify-between items-center h-full flex-col gap-7">
                                        <Image className='wow animate__animated animate__fadeInUp' alt='serviceIcons' src={card.icon} width={100} height={100} />
                                        <p className={`font-bold wow animate__animated animate__fadeInUp ${card.textStyle} text-center text-sm`}>
                                            {card.label}
                                        </p>
                                    </div>
                                </div>
                                <ArrowOutwardIcon className={`w-5 h-5 absolute top-2 right-2 ${card.arrowColor}`} />
                            </div>
                        ) : (
                            <ContactFormDialog>
                                <div
                                    className={`rounded-2xl cursor-pointer wow animate__animated animate__fadeInUp relative py-6 px-10 hover:scale-105 transition-custom hover:shadow-large w-[180px] h-[200px] scale-95`}
                                    style={card.bgStyle}
                                >
                                    <div className="flex flex-col justify-between h-full w-full">
                                        <div className="flex justify-between items-center h-full flex-col gap-7">
                                            <Image className={`wow animate__animated animate__fadeInUp ${card.label === "Refinancing" ? "pt-10" : ''}`} alt='serviceIcons' src={card.icon} width={100} height={100} />
                                            <p className={`font-bold wow animate__animated animate__fadeInUp ${card.textStyle} text-center text-sm`}>
                                                {card.label}
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowOutwardIcon className={`w-5 h-5 absolute top-2 right-2 ${card.arrowColor}`} />
                                </div>
                            </ContactFormDialog>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
