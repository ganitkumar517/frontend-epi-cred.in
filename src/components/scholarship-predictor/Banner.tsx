import Image from 'next/image'
import React from 'react'
import ScholarshipPredictor from '../../../public/tools/scholarship-predictor.svg'

const Banner = () => {
    return (
        <div className="bg-white flex flex-col  py-20"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between mx-24'>
                <div className='space-y-7'>
                    <h1 className='font-bold text-[76px] text-gradient text-gradient'>Scholarship Predictor</h1>
                    <p className='text-[#020238] font-sarabun text-[30px]'>This is a Scholarship Predictor which predicts the<br/> chances of getting scholarship.</p>
                </div>
                <Image src={ScholarshipPredictor} alt="flag" className='' height={300} width={310} />
            </div>

        </div>
    )
}

export default Banner