'use client'
import React from 'react';
import { Typography } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';
import XIcon from '@mui/icons-material/X';
import Nav from '../components/common/Nav';
import { useRouter } from 'next/navigation';

const NotFound = () => {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return (
    <Nav>
      <div
        className="flex flex-col xl:p-12 md:p-8 p-4 "
      >
        <h1 className='sm:text-3xl text-2xl font-bold py-3'>404 - Page not found</h1>
        <p className='sm:text-sm text-xs '>Apologies for the inconvenience. Feel free to continue exploring our website!</p>
        <div className='flex flex-col md:flex-row md:gap-8 gap-5 mt-8'>
        <button
            onClick={() => router.push("/education-loan")}
            className="shin bg-custom-effect p-2 sm:w-[180px] rounded-10  sm:h-[50px] text-white font-bold   hover:scale-105 transition-custom"
          >
           Education Loan
          </button>
          <button
            onClick={() => router.push("/scholarships")}
            className="shin bg-white border-gradient p-2  sm:w-[180px] sm:h-[50px] rounded-lg font-bold hover:scale-105 transition-custom"
          >
            <div className="text-gradient">Scholarships</div>
          </button>
          <button
            onClick={() => router.push("/")}
            className=" p-2 sm:w-[180px] rounded-10  text-black font-bold sm:h-[50px]  hover:scale-105 transition-custom"
          >
           Home page
          </button>
        </div>
          <div className='flex flex-col md:flex-row justify-between md:gap-0 gap-5 md:items-center sm:mt-14 mt-8'>
            <div>
            <p className='lg:text-2xl text-xl font-semibold lg:py-5 py-3'>Learn more about Education Loan</p>
            <div className='lg:text-xl text-base text-blue-500 cursor-pointer flex flex-col gap-1 '>
            <p  onClick={() => router.push("/abroad-education-loan")}>Abroad Education Loan</p>
            <p  onClick={() => router.push("/education-loan-emi-calculator")}>Loan EMI Calculator</p>
            <p  onClick={() => router.push("/bank-comparison-tool")}>Education loan Comparison</p>

            </div>
            <button
           onClick={() => (window.location.href = "tel:+918968839609")}
            className=" bg-[#02347D] p-2 sm:w-[180px] w-full rounded-10 lg:mt-10 mt-6 text-white font-bold   hover:scale-105 transition-custom"
          >
          Contact Us
          </button>
            </div>
            <div className='flex flex-col md:flex-row lg:gap-10  gap-6 md:items-end items-center'>
            <iframe
            width="500"
            height="300"
            className="rounded-lg lg:w-[500px] w-full  lg:h-[300px] h-[200px]"
            src="https://www.youtube.com/embed/HjttdOAXQDs"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
         <div className="flex md:flex-col flex-row gap-4   ">
              <Typography
                className="mr-2 cursor-pointer !font-sarabun "

              >
                <a
                  href="https://www.linkedin.com/company/epicred/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                ><LinkedIn style={{ color: "#0e76a8" }} className='lg:w-[48px] lg:h-[48px] w-[28px] h-[28px] ' /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://x.com/EpiCredofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                > <XIcon style={{ color: "#000000" }} className='lg:w-[48px] lg:h-[48px] w-[28px] h-[28px] '/></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer text-red-600 !font-sarabun"

              >
                <a
                  href="https://www.youtube.com/@epicred.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >  <YouTube color="inherit" className='lg:w-[48px] lg:h-[48px] w-[28px] h-[28px] ' /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://www.instagram.com/epicred.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >   <Instagram style={{ color: "#bc2a8d" }} className='lg:w-[48px] lg:h-[48px] w-[28px] h-[28px] ' /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://www.instagram.com/epicred.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >   <Facebook style={{ color: "#3b5998" }} className='lg:w-[48px] lg:h-[48px] w-[28px] h-[28px] '/></a>
              </Typography>
            </div>

            </div>
          </div>
       
      </div>
    </Nav>
  );
};

export default NotFound;
