import Image from 'next/image'
import React from 'react'

const Bankpage = ({ name, image }: { name: string, image: string }) => {
  return (
    <div className="bg-white flex flex-col gap-16 py-20"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      {/* <div className='flex justify-between lg:mx-20 md:mx-16 mx-4 gap-4'>
        <div className='lg:space-y-10 space-y-4 '>
          <h1 className='font-bold text-2xl lg:text-[36px] text-gradient text-gradient whitespace-nowrap'>{name}</h1>
          <p className='text-normal text-[#3A3A3A] lg:text-2xl text-sm text-justify max-w-[600px]'>See all the info about how you can get educational loan, benefits, eligibility, documents required and much more.</p>
        </div>
        <Image src={image} alt="bank-logo" className=' ' height={200} width={400} />
      </div> */}
      <div className="flex flex-col sm:flex-row-reverse justify-between items-center lg:px-16 sm:px-8 px-6">
  <div className="flex justify-center mb-4 md:mb-0">
    <Image
      src={image}
      alt="flag"
      width={500}
      height={500}
      className="
        w-56 sm:h-56
        md:w-64 md:h-64
        lg:w-72 lg:h-72
        xl:w-80 xl:h-80
      "
    />
  </div>
  <div className="flex flex-col sm:gap-4">
    <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-gradient h-10 lg:h-14">
    {name}
    </h1>
    <p className="lg:text-2xl text-base  py-2 lg:py-8 text-justify lg:max-w-[500px] sm:max-w-[300px]">
    See all the info about how you can get educational loan, benefits, eligibility, documents required and much more.
    </p>
  </div>
</div>

    </div>
  )
}

export default Bankpage
