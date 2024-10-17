import React from 'react'

const About = ({ data }: { data: any }) => {
  return (
    <div className='flex flex-col justify-center items-center space-y-10 mt-20'>
      <h1 className='text-3xl font-bold text-gradient text-gradient pl-5 sm:pl-o'>About {data?.name}</h1>
      <div className=' flex flex-col justify-start md:mx-20 mx-6 lg:mx-36'>
        <div className='flex justify-start gap-14 py-4'>
          <p>Bank Category :</p>
          <p className='bg-[#FEF8E9] px-2 py-1 rounded-full text-sm text-center'>{data?.bankCategory}</p>
        </div>
        {/* <div className='flex justify-start gap-9 my-6'>
          <p className=''>Services Provided :</p>
          <p className='bg-[#ECFCEC] px-2 py-1 rounded-full text-sm'>Credit Card</p>
          <p className='bg-[#ECFCEC] px-2 py-1 rounded-full text-sm'>Abroad Loans</p>
          <p className='bg-[#ECFCEC] px-2 py-1 rounded-full text-sm'>Forex Cards</p>
          <p className='bg-[#ECFCEC] px-2 py-1 rounded-full text-sm'>Flight Tickets</p>
          <p className='bg-[#ECFCEC] px-2 py-1 rounded-full text-sm'>Debit Card</p>
          <p className='bg-[#ECFCEC] px-2 py-1 rounded-full text-sm'>Insurance</p>
        </div> */}
        <p className='text-justify'>{data?.about}</p>
      </div>
    </div>

  )
}

export default About
