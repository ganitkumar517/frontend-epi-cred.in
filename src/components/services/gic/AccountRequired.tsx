import Image from 'next/image'
import React from 'react'

// Card data array
const cardData = [
  {
    title: 'Financial Stability',
    description:
      'The GIC is a guarantee to the Canadian government that students have enough money to support themselves while studying in Canada.',
    imgSrc: '/services/finance.png', // replace with your image path
  },
  {
    title: 'Visa Application Requirement',
    description:
      'For Indian students seeking a study permit under the SDS program, the submission of a GIC certificate is a requirement. ',
    imgSrc: '/services/visa.png',
  },
  {
    title: 'Orderly Fund Disbursement',
    description:
      'Once you arrive in Canada, you will receive an initial lump sum that is usually around CAD 2000. and you get the remaining balance in monthly instalments. ',
    imgSrc: '/services/money.png',
  },
  {
    title: 'Faster Processing',
    description:
      'It streamlines the study permit process. The Canadian government prioritizes requests from students who submit evidence of financial capability in the form of a GIC.',
    imgSrc: '/services/faster.png',
  },
]

const AccountRequired = () => {
  return (
    <div className='flex flex-col justify-center items-center  '>
      <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
        Why is a
        <span className='text-gradient'> GIC Account Required?</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify py-2 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 font-light'>
        If you are an Indian student studying in Canada, you need to have a GIC account, particularly if you are a candidate for the Student Direct Stream (SDS) program. Let us understand why it is so necessary to have a GIC account: 
      </p>

      {/* Cards Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center mt-7'>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex xl:flex-row flex-col justify-between gap-3 items-center w-[90%] max-w-[600px]  border border-[#E6E6E6] p-6 rounded-[40px]  border-gradient-hover hover:!rounded-[40px] shadow-sm'
          >
            <Image src={card.imgSrc} alt={card.title} width={100} height={100} />
            <div className='ml-4'>
              <h3 className='text-[#E4A321] text-2xl font-bold'>{card.title}</h3>
              <p className='text-[#8D8D8D] text-base py-4'>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AccountRequired
