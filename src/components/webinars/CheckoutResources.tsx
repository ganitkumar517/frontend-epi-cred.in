import React from 'react'
const Watch = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/webinar/s1ticzeo8hltwcsnxze1";
const Read = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/webinar/l2iew9htpvqcqovuhnl9";
const Use = 'https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/webinar/r3j1mprok4vo2ks5rjdy';
import Image from 'next/image';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

const CheckoutResources = () => {

  const cardData = [
    {
      id: 1,
      imageSrc: Watch,
      altText: 'webinar',
      title: 'Watch',
      description: 'Watch our Youtube channel to see how we help students to get educational loans very easily.',
      link: 'https://www.youtube.com/@epicred.official',
      readText: 'View Youtube',

    },
    {
      id: 2,
      imageSrc: Read,
      altText: 'webinar',
      title: 'Read',
      description: 'Join our webinars to learn about the best practices for securing educational loans.',
      link: 'https://epicred.in/blog',
      readText: 'Read Blogs',
    },
    {
      id: 3,
      imageSrc: Use,
      altText: 'webinar',
      title: 'Use',
      description: 'Explore various loan options tailored to your needs and find the best one.',
      link: 'https://epicred.in/budget-calculator',
      readText: 'Use tools',
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center mt-16'>
      <h1 className='md:text-4xl text-3xl text-[#3A3A3A] font-bold'>Checkout <span className='text-gradient'>Free Resources</span></h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-10">
        {cardData.map((card) => (
          <div key={card.id} className="bg-white  ">
            <div className="flex flex-col justify-center items-center space-y-3">
              <Image
                src={card.imageSrc}
                alt={card.altText}
                width={330}
                height={220}
                className="w-[330px] h-[220px]  object-cover"
              />
              <a href={card.link}>
                <h2 className="text-3xl font-bold tracking-tight text-[#3A3A3A]">{card.title}</h2>
              </a>
              <p className="px-16 font-normal text-sm text-center text-[#3A3A3A]">
                {card.description}
              </p>
              <a
                href={card.link} target="_blank"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-blue-700"
              >
                {card.readText}
                <ArrowRightAltIcon className="rtl:rotate-180 w-3.5 h-3.5 ms-2 text-blue-700" />
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default CheckoutResources
