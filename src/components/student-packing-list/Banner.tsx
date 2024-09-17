import Image from 'next/image'
import React from 'react'
import PackingList from '../../../public/services/packing-list.svg'

const Banner = () => {
    return (
        <div className="bg-white flex flex-col  py-20"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between mx-24'>
                <div className='flex flex-col gap-4'>
                    <h1 className='font-bold text-[76px] text-gradient text-gradient leading-[74px]'>Student Packing List <br/>Generator</h1>
                    <p className='text-normal text-[30px] text-[#020238]'>This is just an sop generator which generates the<br/> SOP for the users.</p>
                </div>
                <Image src={PackingList} alt="flag" className='' height={320} width={300} />
            </div>

        </div>
    )
}

export default Banner