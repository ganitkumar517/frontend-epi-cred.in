import React from 'react'
import Heading from './Heading'
import Founder from '../../../public/image/picture-profile-demo.svg'
import Founders from '../../../public/image/Founders.svg'
import Highlighter from '../../../public/about/vector/founder-section-highlighter.svg'
import Image from 'next/image'
import { LinkedIn } from '@mui/icons-material'



export default function FounderSection() {

  return (
    <section className="xl:px-44 py-20 px-4 md:px-10 flex flex-col items-center " style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='mb-28'>
        <Heading startText={"Meet Our"} endText={"Founders"} HighLighterComponent={""} />
      </div>
      <div className='flex md:gap-[100px] xl:gap-[180px] gap-[180px] items-center flex-col md:flex-row'>
        <div className='bg-white max-w-[340px] w-full h-[650px] p-2 shadow-2xl rounded-sm'>
          <Image src={Founder} alt="founder" width={320} height={350} />
          <div className='flex justify-between px-3 pt-3'>
            <div>
              <p className='text-[#02347D] text-2xl font-bold'>Prabhnoor Singh</p>
              <p className='text-[#3A3A3A] text-xl'>Founder & CEO</p>
              <p></p>
            </div>
            <a
              href="https://www.linkedin.com/in/prabhnoors/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            > <LinkedIn className='text-[#0077B5] w-[28px] h-[28px] mt-4 cursor-pointer' /></a>
          </div>
          <div className='overflow-y-scroll h-[205px] px-3 pt-3'>
            <p >Prabhnoor, a 24-year-old visionary entrepreneur, is the founder and CEO of Epicred, an innovative education loan marketplace. With a deep passion for education and a commitment to helping students achieve their academic dreams, Prabhnoor embarked on this journey with a singular mission: to ensure that financial constraints never stand in the way of a student's education.

              Epicred was born out of Prabhnoor's dedication to this cause, starting humbly from a park in Chandigarh. What began as a small idea has now grown into a dynamic platform designed to bridge the gap between students and the financial resources they need to attend their dream colleges and universities. Prabhnoor's leadership and expertise as an education loan specialist drive Epicred's vision to make higher education accessible to all, regardless of financial background.

              Epicred is set to revolutionize the way students secure education loans, offering a streamlined and user-friendly process that empowers them to focus on their studies rather than financial worries.</p>

          </div>
        </div>
        <div className='bg-white max-w-[340px] w-full h-[650px] p-1 shadow-2xl pb-2 rounded-sm'>
          <Image src={Founders} alt="founder" width={315} height={345} className='px-3' />
          <div className='flex justify-between px-3 pt-2'>
            <div>
              <p className='text-[#02347D] text-2xl font-bold'>Simran Jakhar</p>
              <p className='text-[#3A3A3A] text-xl'>Co-Founder & COO</p>
              <p></p>
            </div>
            <a
              href="https://www.linkedin.com/in/simran-jakhar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            > <LinkedIn className='text-[#0077B5] w-[28px] h-[28px] mt-4 cursor-pointer' /></a>
          </div>
          <div className='overflow-y-scroll h-[195px] px-3 pt-2'>
            <p >EpiCred, co-founded by Simran Jakhar, is dedicated to revolutionizing education financing for students in tier 2 and tier 3 cities across India. As Co-Founder and COO, Simran brings a distinguished academic background with substantial professional industry and startup experience. An alumna of IIT Delhi with the Institute Silver Medal, Simran has also made significant contributions at ITC Limited, where she led initiatives to enhance quality systems and operational efficiencies.

              In her role at EpiCred, Simran oversees product management, business development and strategic initiatives, ensuring that our platform effectively addresses the needs of students seeking financial support. She plays a pivotal role in communicating our vision and engaging with our community through various channels, including social media.

              Our mission at EpiCred is to simplify and streamline the student loan process, eliminating financial barriers that can hinder access to quality education. We are committed to providing a user-friendly platform that facilitates easy access to financial support, empowering students in their academic and career pursuits.

              Connect with Simran Jakhar on LinkedIn <a
                href="https://www.linkedin.com/in/simran-jakhar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className='cursor-pointer text-blue-500'
              > (https://www.linkedin.com/in/simran-jakhar)</a> to learn more about our initiatives and how we are working to make education financing more accessible.

              Join us in our endeavor to break down financial obstacles and create a future where every student can achieve their full potential!</p>
          </div>
        </div>
      </div>


    </section>
  )
}
