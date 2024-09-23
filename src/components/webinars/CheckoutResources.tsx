import React from 'react'
import Watch from '../../../public/webinar/watch.svg';
import Read from '../../../public/webinar/read.svg';
import Use from '../../../public/webinar/use.svg';
import Image from 'next/image';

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
          link: '#',
          readText: 'Use tools',
        },
      ];  

  return (
    <div className='flex flex-col justify-center items-center mt-16'>
        <h1 className='text-4xl text-[#3A3A3A] font-bold'>Checkout <span className='text-gradient'>Free Resources</span></h1>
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
              <h5 className="text-3xl font-bold tracking-tight text-[#3A3A3A]">{card.title}</h5>
            </a>
            <p className="px-16 font-normal text-sm text-center text-[#3A3A3A]">
              {card.description}
            </p>
            <a
              href={card.link} target="_blank" 
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-blue-700"
            >
              {card.readText}
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
        </div>
      ))}
    </div>
      
    </div>
  )
}

export default CheckoutResources
