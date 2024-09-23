'use client';

import React from 'react'
import { Typography } from '@mui/material';

import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';

const Footer = () => {

  return (
    <div className='mt-24 pb-3'>
      <div className='flex justify-center items-center border-b-2 mx-8'>
        <h1 className='text-xl font-semibold pb-4'>More About<a href="https://epicred.in" rel="noopener noreferrer"
          aria-label="LinkedIn Profile" target='_blank'> <span className='text-gradient text-gradient cursor-pointer'>Epicred</span></a></h1>
      </div>
      <div className='flex flex-col md:flex-row justify-center gap-4 items-center md:justify-between mx-8'>
        <p className='mt-4'>© 2024 EpiScholar. All rights reserved.</p>
        <div>
          <div className="xl:block lg:block md:block">
            <Typography className=" hidden md:block font-bold mb-2 text-base !font-sarabun  wow animate__animated animate__fadeInUp">
              Follow us on social media
            </Typography>
            <div className="flex gap-4  wow animate__animated animate__fadeInUp">
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://www.linkedin.com/company/epicred/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                ><LinkedIn style={{ color: "#0e76a8" }} /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://x.com/EpiCredofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                > <Twitter style={{ color: "#1da1f2" }} /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer text-red-600 !font-sarabun"

              >
                <a
                  href="https://www.youtube.com/@epicred.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >  <YouTube color="inherit" /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://www.instagram.com/epicred.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >   <Instagram style={{ color: "#bc2a8d" }} /></a>
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"

              >
                <a
                  href="https://www.instagram.com/epicred.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                >   <Facebook style={{ color: "#3b5998" }} /></a>
              </Typography>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Footer
