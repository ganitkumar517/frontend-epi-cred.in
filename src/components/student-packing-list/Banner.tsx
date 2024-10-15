import Image from 'next/image'
import React from 'react'
import PackingList from '../../../public/services/packing-list.svg'

const Banner = () => {
    return (
        <div className="bg-white flex flex-col  py-20"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between md:mx-16 lg:mx-24 sm:mx-10 mx-4'>
                <div className='flex flex-col gap-4'>
                    <h1 className='font-bold lg:text-6xl md:text-3xl text-2xl text-gradient text-gradient lg:leading-[74px]'>Student Packing List <br/>Generator</h1>
                    <p className='text-normal lg:text-2xl  sm:text-lg text-sm text-[#020238]'>This is just an Student packing list generator which generates the  list</p>
                </div>
                <Image src={PackingList} alt="flag" className='lg:w-[250px] md:w-[180px] sm:w-[130px] w-[100px]' height={320} width={300} />
            </div>

        </div>
    )
}

export default Banner