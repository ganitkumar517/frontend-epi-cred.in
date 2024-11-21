import React from 'react';
const WebinarPage = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/webinar/l8uoczetufsxu55amp84";
import Image from 'next/image';

const Webinar = () => {
  return (
    <div className="flex flex-col justify-center items-center py-10 px-4">
      <div className="flex flex-col justify-center items-center">
        <p className="text-white bg-[#02347D] p-1 rounded-full w-[120px] flex justify-center items-center whitespace-nowrap text-center">
          Free Webinar!
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center py-8">
          Empower Your Future with Our{' '}
          <br className='hidden md:block' />
          Educational Loans{' '}
          <span className="text-gradient">Webinar</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-[#4A4A4A] text-center px-4 md:px-0">
          Discover How to Fund Your Dreams Without the Financial Stress
        </p>
        <div className="flex gap-4 mt-10">
          <button
            className="shin bg-white border-gradient p-2 w-[160px] sm:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
          >
            <div className="text-gradient">Learn more</div>
          </button>

          <button
            className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
          >
            Register
          </button>
        </div>
        <Image
          src={WebinarPage}
          alt="webinar"
          height={400}
          width={1240}
          priority
          className="w-full max-w-[95%] sm:max-w-[80%] lg:max-w-[1240px] flex justify-center items-center mt-6"
        />
      </div>
    </div>
  );
};

export default Webinar;
