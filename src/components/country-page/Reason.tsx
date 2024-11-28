import React from 'react';
const Teaching = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto,w_120,h_120/v1/country-page/ekfansfqq6dafqytaerb";
const Scholar = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto,w_120,h_120/v1/country-page/p0to1jwxxvaaibpg2wwd";
const Books = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto,w_120,h_120/v1/country-page/aclwszgna8vd1xo0blkv";
const Infra = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto,w_120,h_120/v1/country-page/z8ldrqlgjlufsjgb6xxo";
const People = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto,w_120,h_120/v1/country-page/hw7u8bxdfiupxy701xdb";
import Image from 'next/image';

const reasons = [
  {
    title: 'Quality of Teaching',
    description: 'UK universities boast high standards (QAA) and world-class academics, ideal for international students to learn and grow.',
    image: Teaching,
  },
  {
    title: 'Scholarship & Funding',
    description: 'UK universities offer numerous scholarships and funding opportunities for international students.',
    image: Scholar,
  },
  {
    title: 'Unique Courses',
    description: 'UK universities provide a wide range of unique courses and specialized programs.',
    image: Books,
  },
  {
    title: 'Best Infrastructure',
    description: 'UK universities are equipped with state-of-the-art infrastructure and facilities.',
    image: Infra,
  },
  {
    title: 'Better Opportunities',
    description: 'Graduating from a UK university opens up numerous career and networking opportunities.',
    image: People,
  },
  {
    title: 'Quality of Teaching',
    description: 'UK universities boast high standards (QAA) and world-class academics, ideal for international students to learn and grow.',
    image: Teaching,
  },
  {
    title: 'Scholarship & Funding',
    description: 'UK universities offer numerous scholarships and funding opportunities for international students.',
    image: Scholar,
  },
  {
    title: 'Unique Courses',
    description: 'UK universities provide a wide range of unique courses and specialized programs.',
    image: Books,
  },
];

const Reason = ({ data }: { data: any }) => {
  return (
    <div className='flex flex-col justify-center items-center mt-16 px-4'>
      <h1 className='text-3xl font-bold text-gradient text-gradient text-center'>
        Top 5 reasons to study in {data?.name}
      </h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-14 mt-14'>
        {data?.reasons.map((reason: any, index: number) => (
          <div
            key={index}
            className="relative max-w-sm p-6 bg-[#FDF1FF] border w-full sm:w-[300px] h-[230px] border-gray-200 shadow-2xl rounded-2xl "
          >
            <h2 className="mb-2 text-xl font-bold tracking-tight text-[#4479CE] ">
              {reason.title
                .split(' ')
                .map((word: any, i: any) =>
                  i === 1 ? (
                    <React.Fragment key={i} >
                      <br key={i} />
                      {word}
                    </React.Fragment>
                  ) : (
                    word
                  )
                )}
            </h2>
            <p className="font-normal text-gray-700  mt-3">
              {reason.description}
            </p>
            <Image
              src={reasons[index].image}
              alt={reason.title}
              className='absolute -top-12 right-4'
              height={120}
              width={120}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reason;
