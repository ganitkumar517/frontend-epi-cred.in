import React from 'react'
import Heading from './Heading'
import Image from 'next/image'
import ErrorIcon from '@mui/icons-material/Error';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
export default function CompareGlance() {

    return (
        <div className='flex flex-col lg:gap-16 gap-6 py-6 lg:py-12 md:gap-12 md:py-12 mx-4'>
            <Heading startText='Compare at a ' endText='Glance' />
            <div className='flex md:flex-row flex-col gap-12 justify-center'>
                <div className='border border-[#4479CE] rounded-3xl p-6 flex flex-col lg:gap-12 md:gap-9 gap-6 max-w-[600px] w-full'>
                    <Image src={"https://res.cloudinary.com/dydvnnl6r/image/upload/v1757935375/without-epicred_selqew.webp"} width={344} height={263} alt='without-epicred' className='mx-auto' />
                    <p className='lg:text-4xl md:text-base text-sm font-bold'>Without EpiCred</p>
                    <div className='xl:text-xl md:text-sm text-xs flex flex-col gap-5'>
                        <p className='flex items-center gap-2'><ErrorIcon className='w-6 h-6 text-[#E88A8A]' /> Students struggle with upfront fees</p>
                        <p className='flex items-center gap-2'><ErrorIcon className='w-6 h-6 text-[#E88A8A]' /> Institutes face fee delays</p>
                        <p className='flex items-center gap-2'><ErrorIcon className='w-6 h-6 text-[#E88A8A]' /> Lower affordability, fewer enrollments</p>
                        <p className='flex items-center gap-2'><ErrorIcon className='w-6 h-6 text-[#E88A8A]' /> Manual, fragmented handling</p>
                    </div>
                </div>
                <div className='border border-[#4479CE] rounded-3xl p-6 flex flex-col lg:gap-12 md:gap-9 gap-6 max-w-[600px] w-full'>
                    <Image src={"https://res.cloudinary.com/dydvnnl6r/image/upload/v1757935410/with-epicred_txwqv8.webp"} width={344} height={263} alt='without-epicred' className='mx-auto' />
                    <p className='lg:text-4xl md:text-base text-sm font-bold'>With EpiCred</p>
                    <div className='xl:text-xl md:text-sm text-xs flex flex-col gap-5'>
                        <p className='flex items-center gap-2'><CheckCircleIcon className='w-6 h-6 text-success-500' /> Easy EMI financing via banks & NBFCs</p>
                        <p className='flex items-center gap-2'><CheckCircleIcon className='w-6 h-6 text-success-500' /> Timely settlements through financial partners</p>
                        <p className='flex items-center gap-2'><CheckCircleIcon className='w-6 h-6 text-success-500' /> Higher access, more admissions & retention</p>
                        <p className='flex items-center gap-2'><CheckCircleIcon className='w-6 h-6 text-success-500' /> Streamlined, transparent process</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
