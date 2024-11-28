import Image from 'next/image';
import React from 'react'

const JoinUs = () => {

  const cardData = [
    {
      id: 1,
      title: 'Comprehensive Guidance',
      description: 'Learn about the different types of educational loans available and which one suits your needs best.',
      icon: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732180250/webinar/sgkyexhnvlmqthv7tng4.svg",
    },
    {
      id: 2,
      title: 'Expert Advice',
      description: ' Interact with financial experts and get personalized advice on loan applications, interest rates, repayment plans, and more.',
      icon: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732180250/webinar/o578sm7ihjsgagrvwlv9.svg",
    },
    {
      id: 3,
      title: 'Exclusive Offers',
      description: 'Discover special loan packages and exclusive offers available only to webinar attendees.',
      icon: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732180250/webinar/e86ygtyv8bbkcvud6bli.svg",
    },
    {
      id: 4,
      title: 'Success Stories',
      description: 'Hear from students who have successfully navigated the loan process and achieved their educational goals.',
      icon: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732181929/webinar/b9m8pnwnfsjjwvcfxjnr.svg",
    },

  ];

  return (
    <div className='flex flex-col justify-center items-center mt-20'>
      <h1 className='text-4xl text-[#3A3A3A] font-bold'>Why <span className='text-gradient'>Join Us?</span> </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 lg:px-20 md:px-10 px-4">
        {cardData.map((card) => (
          <div key={card.id} className="bg-white flex flex-col justify-center items-center gap-4 text-justify align-middle">
            <Image src={card.icon} alt={card.title} width={48} height={48} className='w-12 h-12' />
            <h2 className="text-3xl font-semibold tracking-tight text-[#3A3A3A]">{card.title}</h2>
            <p className="font-normal px-10 text-base text-[#667085]">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default JoinUs
