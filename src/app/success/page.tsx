'use client'

import React from "react";
import Image from "next/image";
import { Typography } from '@mui/material';
import { LinkedIn, YouTube, Instagram, Facebook } from '@mui/icons-material';
import { useRouter } from 'next/navigation';



const Success = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col justify-center items-center text-center gap-3  pt-16 px-4  ">
      <Image
        src="/icons/success.svg"
        alt="success-svg"
        width={500}
        height={300}
        className=""
      />
      <h1 className="sm:text-3xl text-xl font-bold sm:py-8 py-4 ">
        Thank You for Applying with{" "}
        <span className="text-gradient">Epicred.</span>
      </h1>
      <p className="sm:text-xl text-sm xl:px-44 lg:px-32 sm:px-16 px-auto sm:text-center  text-justify">
        Your application has been successfully submitted.We appreciate you
        choosing Epicred as your trusted partner. Our team is reviewing your
        application and will get back to you soon with the next steps.
      </p>
      <div className="flex flex-col gap-3 pt-16 ">
        
        <p className="sm:text-xl text-sm font-semibold xl:whitespace-nowrap px-2">
          While you wait, check out these helpful videos to better understand
          the process and make informed decisions:
        </p>
        <div className="flex flex-col xl:flex-row xl:justify-between justify-center items-center text-center gap-7 py-8 px-2  ">
          <iframe
            width="600"
            height="400"
            className="rounded-lg sm:w-[600px] w-full sm:h-[400px] h-[200px]"
            src="https://www.youtube.com/embed/j6r2i_mIaLA"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <iframe
            width="600"
            height="400"
             className="rounded-lg sm:w-[600px] w-full sm:h-[400px] h-[200px]"
            src="https://www.youtube.com/embed/HjttdOAXQDs"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <p className="sm:text-xl text-sm font-semibold pt-7 px-2">
          You can also follow our social media handles to stay updated with
          latest study abroad trends.
        </p>
        <div className="flex gap-4 justify-center items-center text-center pb-16 px-2">
              <Typography
                className="mr-2 cursor-pointer !font-sarabun "
                onClick={() => router.push("https://www.linkedin.com/company/epicred/")}
              >
                <LinkedIn style={{ color: "#0e76a8" }} className='sm:w-16 w-10 sm:h-16 h-10' />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer text-red-600 !font-sarabun"
                onClick={() => router.push("https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil")}
              >
                <YouTube color="inherit" className='sm:w-16 w-10 sm:h-16 h-10' />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"
                onClick={() => router.push("https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA==")}
              >
                <Instagram style={{ color: "#bc2a8d" }} className='sm:w-16 w-10 sm:h-16 h-10' />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"
                onClick={() => router.push("https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL")}
              >
                <Facebook style={{ color: "#3b5998" }} className='sm:w-16 w-10 sm:h-16 h-10' />
              </Typography>
            </div>
        </div>
      </div>
  );
};

export default Success;
