'use client'
import React from 'react'
import Image from 'next/image'
import ExcludeIcon from '../../../public/vectors/Refer-exclude.svg'
import ExcludeIconMobile from '../../../public/vectors/Refer-exclude-mobil.svg'
import { useRouter } from 'next/navigation'

export default function ReferPage() {
    const router = useRouter()
    return (
        <div className='xl:px-11 lg:px-11 relative '>
            <div className='xl:p-4 lg:p-4 p-2 xl:h-[129px] lg:h-[129px] h-[73px] flex items-center gap-4 justify-between  xl:block lg:block' style={{
                background: "linear-gradient(90deg, #E97D4F 0%, #C34350 15%, rgba(40, 34, 104, 0.984004) 30%, rgba(40, 34, 104, 0.986289) 37.5%, rgba(40, 34, 104, 0.984385) 47%, #A83E9B 59.5%, rgba(40, 34, 103, 0.987051) 71%, rgba(40, 34, 103, 0.987813) 87.5%, #262366 100%)"
            }}>
                <div className='z-50 xl:text-3xl lg:text-3xl text-xs relative border-2 border-white flex justify-between items-center px-10 h-full w-full rounded-xl'>
                    <span className=' text-white font-bold  wow animate__animated animate__fadeInUp'>Introduce Friends to Better Loans & <span className='ml-2 text-[#FF9C24]'>Get Rs. 2500 Each!</span></span>
                    <button className='hidden xl:block lg:block py-2 w-64 font-bold rounded-lg bg-custom-effect hover:scale-105 transition-custom text-white  wow animate__animated animate__fadeInUp' onClick={() => router.push('/refer&earn')}>Refer Now</button>
                </div>
                <div className='xl:hidden lg:hidden'>
                    <button className=' py-1 w-24 font-bold rounded-lg bg-custom-effect hover:scale-105 transition-custom text-white  wow animate__animated animate__fadeInUp' onClick={() => router.push('/refer&earn')}>Refer Now</button>
                </div>
            </div>
            <Image src={ExcludeIcon} alt='exclude' className='absolute top-0 left-16 hidden xl:block lg:block' />
            <Image src={ExcludeIconMobile} alt='exclude' className='absolute top-0 left-16 xl:hidden lg:hidden ' />
        </div>
    )
}
