import React from 'react'
import WebinarPage from '../../../public/webinar/webinar-page.svg';
import Image from 'next/image';

const Webinar = () => {
  return (
    <div className='flex flex-col justify-center items-center py-10 mt-16'>
        <div className='flex flex-col justify-center items-center'>
      <p className='text-white bg-[#02347D] p-1 rounded-full w-[120px] flex justify-center items-center whitespace-nowrap text-center'>Free Webinar!</p>
      <h1 className='text-6xl font-bold text-center  py-8'>Empower Your Future with Our<br/> Educational Loans <span className='text-gradient'>Webinar</span></h1>
      <p className='text-2xl text-[#969696]'>Discover How to Fund Your Dreams Without the Financial Stress</p>
      <div className='flex gap-4 mt-10'>
        

      <button

            className="shin bg-white border-gradient p-2 w-[180px] rounded-10   font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            
          ><div className='text-gradient'> Learn more</div>
           
          </button>
       
          <button
            className="shin bg-custom-effect p-2 w-[180px] rounded-10   text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            
          >
           Register
          </button>
      </div>
<Image src={WebinarPage} alt='webinar' height={400} width={1240} className='scale-90 flex justify-center place-items-center mt-6 ' />      
        </div>
    </div>
  )
}

export default Webinar
