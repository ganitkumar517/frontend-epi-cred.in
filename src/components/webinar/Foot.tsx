import React from 'react'
import { Typography } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';

const Foot = () => {
  return (
    <div className='mt-16 pb-3'>
        <div className='flex justify-center items-center border-b-2 mx-8'>
            <h1 className='text-[20px] font-semibold pb-4'>More About <span className='text-gradient text-gradient'>Epicred</span></h1>
        </div>
        <div className='flex justify-between mx-8'>
            <p className='mt-4'>© 2024 . All rights reserved.</p>
            <div>
            <div className=" hidden xl:block lg:block md:block">
            <Typography className="font-bold mb-2 text-base !font-sarabun  wow animate__animated animate__fadeInUp">
              Follow us on social media
            </Typography>
            <div className="flex gap-4  wow animate__animated animate__fadeInUp">
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"
               
              >
                <LinkedIn style={{ color: "#0e76a8" }} />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"
                
              >
                <Twitter style={{ color: "#1da1f2" }} />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer text-red-600 !font-sarabun"
                
              >
                <YouTube color="inherit" />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"
                
              >
                <Instagram style={{ color: "#bc2a8d" }} />
              </Typography>
              <Typography
                className="mr-2 cursor-pointer !font-sarabun"
                
              >
                <Facebook style={{ color: "#3b5998" }} />
              </Typography>
            </div>
          </div>
            </div>
        </div>
      
    </div>
  )
}

export default Foot
