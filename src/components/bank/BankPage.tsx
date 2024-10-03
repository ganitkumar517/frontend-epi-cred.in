import Image from 'next/image'
import React from 'react'

const Bankpage = ({ name, image }: { name: string, image: string }) => {
  return (
    <div className="bg-white flex flex-col gap-16 py-20"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex justify-between lg:mx-20 md:mx-16 mx-4 gap-4'>
        <div className='lg:space-y-10 space-y-4 '>
          <h1 className='font-bold text-2xl lg:text-[36px] text-gradient text-gradient whitespace-nowrap'>{name}</h1>
          <p className='text-normal text-[#3A3A3A] lg:text-2xl text-sm text-justify max-w-[600px]'>See all the info about how you can get educational loan, benefits, eligibility, documents required and much more.</p>
        </div>
        <Image src={image} alt="bank-logo" className=' ' height={200} width={400} />
      </div>

    </div>
  )
}

export default Bankpage
