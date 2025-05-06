'use client'

import { LinkedIn } from '@mui/icons-material';
import Image from 'next/image';
import React from 'react';
import Expertise from './Expertise';

interface AuthorData {
  userProfilePic?: string;
  name?: string;
  overviewDescription?: string;
  linkedInUrl?: string;
  expertise?: string[];
}

interface BannerProps {
  data?: AuthorData[];
}

const Banner = ({ data }: BannerProps) => {
  // Access the first element of the data array
  const authorData = data?.[0];

  console.log('Banner data:', data); // Debug: Log incoming data
  console.log('Banner authorData:', authorData); // Debug: Log processed authorData

  return (
    <div
      className="bg-white flex flex-col py-10"
      style={{
        backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg')",
      }}
    >
      <div className="flex flex-col md:flex-row-reverse justify-between items-center xl:px-16 lg:px-14 sm:px-8 px-6">
        {/* Image First on Mobile, Right on Tablet/Desktop */}
        <div className="flex justify-center mb-4 md:mb-0">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
            <Image
              src={authorData?.userProfilePic || '/image/author.svg'}
              alt="User Profile"
              layout="fill"
              objectFit="contain"
              className="rounded-lg"
              priority
            />
          </div>
        </div>

        {/* Title and Description */}
        <div className="flex flex-col sm:gap-4 justify-center items-center md:items-start">
          <h1 className="flex gap-3 font-bold md:text-3xl text-2xl text-center text-gradient pb-3">
            {authorData?.name || 'Loading...'}
            {authorData?.linkedInUrl && (
              <a href={authorData.linkedInUrl} target="_blank" rel="noopener noreferrer">
                <LinkedIn className="w-[32px] h-[32px] text-blue-800" />
              </a>
            )}
          </h1>
          <p className="text-[#3a3a3a] lg:max-w-[912px] md:max-w-[350px] text-xs sm:text-sm lg:text-xl text-justify pt-4 md:pt-0">
            {authorData?.overviewDescription || 'Loading...'}
          </p>
        </div>
      </div>
      <Expertise data={data} />
    </div>
  );
};

export default Banner;