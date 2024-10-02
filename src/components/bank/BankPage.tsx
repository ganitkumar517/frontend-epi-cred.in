import Image from 'next/image'
import React from 'react'
import Bank from '../../../public/image/bank.svg'

const Bankpage = ({ name }: { name: string;  }) => {
  return (
    <div className="bg-white flex flex-col gap-16 py-20"
    style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
        <div className='flex justify-between mx-20 '>
            <div className='space-y-10'>
      <h1 className='font-bold text-[36px] text-gradient text-gradient whitespace-nowrap'>{name}</h1>
      <p className='text-normal text-[#3A3A3A] text-[24px]'>See all the info about how you can get educational loan, benefits,<br/> eligibility, documents required and much more.</p>
            </div>
            <Image src={Bank} alt="flag" className=' ' height={200} width={400}/>
        </div>
       
    </div>
  )
}

export default Bankpage
