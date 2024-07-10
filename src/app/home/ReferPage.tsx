import React from 'react'
import Image from 'next/image'
import ExcludeIcon from '../../../public/vectors/Refer-exclude.svg'

export default function ReferPage() {
    return (
        <div className='px-11 relative '>
            <div className='p-4 h-[129px]' style={{
                background: "linear-gradient(90deg, #E97D4F 0%, #C34350 15%, rgba(40, 34, 104, 0.984004) 30%, rgba(40, 34, 104, 0.986289) 37.5%, rgba(40, 34, 104, 0.984385) 47%, #A83E9B 59.5%, rgba(40, 34, 103, 0.987051) 71%, rgba(40, 34, 103, 0.987813) 87.5%, #262366 100%)"
            }}>
                <div className='z-50 relative border-2 border-white flex justify-between items-center px-10 h-full rounded-xl'>
                    <span className='text-3xl text-white font-bold  wow animate__animated animate__fadeInUp'>Introduce Friends to Better Loans & <span className='ml-2 text-[#FF9C24]'>Get Rs. 2500 Each!</span></span>
                    <button className='py-2 w-36 font-bold text-2xl rounded-lg bg-custom-effect hover:scale-105 transition-custom text-white  wow animate__animated animate__fadeInUp'>Refer Now</button>

                </div>
            </div>
            <Image src={ExcludeIcon} alt='exclude' className='absolute top-0 left-16' />
        </div>
    )
}
