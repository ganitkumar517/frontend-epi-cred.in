import React from 'react'
import Image from 'next/image';
import Founders from '../../../public/country-image/Founders.svg'
import { LinkedIn } from '@mui/icons-material'


const Card = () => {
  return (
    <div className='flex justify-between px-20'>
        <div className='mt-20  flex flex-col justify-center text-center items-center space-y-5 w-[758px] h-[720px]'>
        <p className=' bg-[#E6E6E6] p-1 rounded-full w-[100px] text-sm text-[#2B2B2B] text-center'>Presenter</p>
        <h1 className='text-5xl text-[#3A3A3A] font-bold'>Meet <span className='text-gradient'>Simran</span></h1>
        <p className='text-[#3A3A3A] text-xl'>Co-Founder of <strong>EpiCred</strong></p>
        <div className='h-[340px] w-[560px] overflow-y-scroll text-justify px-3'>

        <p>EpiCred, co-founded by Simran Jakhar, is dedicated to revolutionizing education financing for students in tier 2 and tier 3 cities across India. As Co-Founder and COO, Simran brings a distinguished academic background with substantial professional industry and startup experience. An alumna of IIT Delhi with the Institute Silver Medal, Simran has also made significant contributions at ITC Limited, where she led initiatives to enhance quality systems and operational efficiencies. In her role at EpiCred, Simran oversees product management, business development and strategic initiatives, ensuring that our platform effectively addresses the needs of students seeking financial support. She plays a pivotal role in communicating our vision and engaging with our community through various channels, including social media.

Our mission at EpiCred is to simplify and streamline the student loan process, eliminating financial barriers that can hinder access to quality education. We are committed to providing a user-friendly platform that facilitates easy access to financial support, empowering students in their academic and career pursuits.

Connect with Simran Jakhar on LinkedIn (https://www.linkedin.com/in/simran-jakhar) to learn more about our initiatives and how we are working to make education financing more accessible. 

Join us in our endeavor to break down financial obstacles and create a future where every student can achieve their full potential!</p>
        </div>
        </div>
        <div>
       <div className='h-[620px] pt-48 pr-12'>
       <Image src={Founders} alt="founder" width={400} height={520} className='px-3'/>
                 <div className='flex justify-between px-3 pt-2'>
                    <div>
                    <p className='text-[#02347D] text-2xl font-bold'>Simran Jakhar</p>
                    <p className='text-[#3A3A3A] text-xl'>Co-Founder</p>
                    <p></p>
                    </div>
                   {/* <LinkedIn className='text-[#0077B5] w-[28px] h-[28px] mt-4'/> */}
                   <a
      href="https://www.linkedin.com/in/simran-jakhar"
      target="_blank" 
      rel="noopener noreferrer"  
      aria-label="LinkedIn Profile"
    > <LinkedIn className='text-[#0077B5] w-[28px] h-[28px] mt-4 cursor-pointer'/></a>
                 </div>
       </div>
        </div>
      
    </div>
  )
}

export default Card
