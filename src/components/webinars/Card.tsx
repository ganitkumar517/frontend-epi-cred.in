import React from 'react';
import Image from 'next/image';
import CoFounders from '../../../public/image/CoFounders.jpeg';
import { LinkedIn } from '@mui/icons-material';

const Card = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-center lg:justify-between px-4 lg:px-20 py-10">
      {/* Text Section */}
      <div className="flex flex-col justify-center text-center lg:text-left items-center lg:items-start space-y-5 w-full lg:w-[758px] mt-10 lg:mt-20">
        <p className="bg-[#E6E6E6] p-1 rounded-full w-[100px] text-sm text-[#2B2B2B] text-center">
          Presenter
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#3A3A3A] font-bold">
          Meet <span className="text-gradient">Simran</span>
        </h1>
        <p className="text-[#3A3A3A] text-lg sm:text-xl">
          Co-Founder of <strong>EpiCred</strong>
        </p>
        <div className="h-[200px] sm:h-[340px] w-full lg:w-[560px] overflow-y-scroll text-justify px-3 text-sm sm:text-base lg:text-lg">
          <p>
            EpiCred, co-founded by Simran Jakhar, is dedicated to revolutionizing education financing for students in tier 2 and tier 3 cities across India. As Co-Founder and COO, Simran brings a distinguished academic background with substantial professional industry and startup experience. An alumna of IIT Delhi with the Institute Silver Medal, Simran has also made significant contributions at ITC Limited, where she led initiatives to enhance quality systems and operational efficiencies.
          </p>
          <p>
            In her role at EpiCred, Simran oversees product management, business development, and strategic initiatives, ensuring that our platform effectively addresses the needs of students seeking financial support. She plays a pivotal role in communicating our vision and engaging with our community through various channels, including social media.
          </p>
          <p>
            Connect with Simran Jakhar on LinkedIn<a  href="https://www.linkedin.com/in/simran-jakhar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile" className='text-blue-400'> (https://www.linkedin.com/in/simran-jakhar)</a> to learn more about our initiatives and how we are working to make education financing more accessible.
          </p>
          <p>
            Join us in our endeavor to break down financial obstacles and create a future where every student can achieve their full potential!
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div className="mt-10 lg:mt-0 flex justify-center lg:justify-end w-full lg:w-auto">
        <div className="h-auto lg:h-[620px] lg:pt-20 pr-0 lg:pr-12">
          <Image
            src={CoFounders}
            alt="founder"
            width={400}
            height={520}
            className="px-3"
          />
          <div className="flex justify-between px-3 pt-2">
            <div>
              <p className="text-[#02347D] text-lg sm:text-xl lg:text-2xl font-bold">
                Simran Jakhar
              </p>
              <p className="text-[#3A3A3A] text-base sm:text-lg lg:text-xl">
                Co-Founder
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/simran-jakhar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <LinkedIn className="text-[#0077B5] w-[28px] h-[28px] mt-4 cursor-pointer" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
