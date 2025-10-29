import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import Domestic from '../../../../public/country-image/domestic.png'
import International from '../../../../public/country-image/internatonal.png'

const TypesEducationLoan = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of education loans   <span className='text-gradient'>without collateral</span>
            </h2>

            <div className="grid xl:grid-cols-2 gap-16 mx-auto">
                <div className='flex mxs:flex-row flex-col gap-6 items-center md:w-[480px] border border-[#4479CE] h-full p-5 shadow-[0px_4px_32px_0px_#DEEAFF]'>
                    <Image src={Domestic} alt='' width={150} height={180} className='mxs:w-[150px] w-full h-[180px]' />
                    <div className='flex flex-col gap-8'>
                        <h3 className=' md:text-base lg:text-xl text-sm font-semibold text-[#02347d]'>Domestic Education Loan (India)</h3>
                        <div className='flex flex-col gap-4'>
                            {[
                                "For students pursuing studies within India.",
                                "Offered by public and private banks, NBFCs.",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start justify-start gap-4">
                                    <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
                <div className='flex mxs:flex-row flex-col gap-6 items-center md:w-[480px] border border-[#4479CE] h-full p-5 shadow-[0px_4px_32px_0px_#DEEAFF]'>
                    <Image src={International} alt='' width={150} height={180} className='mxs:w-[150px] w-full h-[180px]' />
                    <div className='flex flex-col gap-8'>
                        <p className='md:text-base lg:text-xl text-sm font-semibold text-[#02347d]'>International Education Loan (Abroad) </p>
                        <div className='flex flex-col gap-4'>
                            {[
                                "Study abroad in countries like the USA, Canada, Australia, Germany, etc. ",
                                "Offered by banks, NBFCs, and international lending platforms. ",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start justify-start gap-4">
                                    <SendIcon className="text-[#1F3F77]  mt-0.5 w-4 h-4" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default TypesEducationLoan
