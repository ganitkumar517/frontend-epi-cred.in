import Image from 'next/image'
import React from 'react'
import GPACalculator from '../../../public/services/GPACalculator.svg'

const Banner = () => {
    return (
        <div className="bg-white flex flex-col  py-20"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between md:mx-16 lg:mx-24 sm:mx-10 mx-4'>
                <div className='lg:space-y-10 space-y-6' >
                    <h1 className='font-bold lg:text-6xl md:text-3xl text-2xl text-gradient text-gradient'>GPA Converter</h1>
                    <p className='text-normal lg:text-2xl md:text-xl sm:text-lg text-sm'>This is just an sop generator which generates the SOP for the users.</p>
                </div>
                <Image src={GPACalculator} alt="flag" className='lg:w-[250px] md:w-[180px] sm:w-[130px] w-[100px]' height={350} width={250} />
            </div>

        </div>
    )
}

export default Banner