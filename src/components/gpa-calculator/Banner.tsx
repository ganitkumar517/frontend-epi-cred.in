import Image from 'next/image'
import React from 'react'
import GPACalculator from '../../../public/services/GPACalculator.svg'

const Banner = () => {
    return (
        <div className="bg-white flex flex-col  py-20"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between mx-24'>
                <div className='space-y-10'>
                    <h1 className='font-bold text-6xl text-gradient text-gradient'>GPA Converter</h1>
                    <p className='text-normal text-[24px]'>This is just an sop generator which generates the SOP for the users.</p>
                </div>
                <Image src={GPACalculator} alt="flag" className='' height={350} width={250} />
            </div>

        </div>
    )
}

export default Banner