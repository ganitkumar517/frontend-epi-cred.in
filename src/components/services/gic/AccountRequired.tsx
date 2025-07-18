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
    <div className='flex flex-col justify-center items-center lg:px-20 md:px-10 px-4 '>
      <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
        Why is a
        <span className='text-gradient'> GIC Account Required?</span>
      </h2>
      <p className=' text-justify py-6  md:text-sm text-xs  font-light'>
        If you are an Indian student studying in Canada, you need to have a GIC account, particularly if you are a candidate for the Student Direct Stream (SDS) program. Let us understand why it is so necessary to have a GIC account:
      </p>

      {/* Cards Grid */}
      <div className='flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full'>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center overflow-hidden  items-center w-[240px] flex-shrink-0   max-w-[230px]    gap-3    border border-[#E6E6E6] p-6 rounded-[40px]  border-grad-hover hover:!rounded-[40px] shadow-sm'
          >
            <Image src={card.imgSrc} alt={card.title} width={50} height={50} />
            <div className='mt-2'>
              <h3 className=' md:text-sm text-xs font-bold text-nowrap text-[#02347d]'>{card.title}</h3>
              <p className='text-[#505050] md:text-sm text-xs py-4 md:h-[170px]'>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AccountRequired
