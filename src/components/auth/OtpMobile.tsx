import React from 'react'
import Image from "next/image";
import BannerImage from "../../../public/auth/bannerGirl.svg";
import Logo from "../../../public/auth/Logo&tagline.svg";
import OtpEmail from './OtpEmail';
import "./styles.css";

const OtpMobile = () => {
  return (
    <div className=" flex justify-center items-center h-screen ">
        <div className=' w-1/2 hidden lg:block'>
            <div className=" flex flex-col justify-center items-center ">
                    <Image src={Logo} width={200} height={80} alt="logo" />
                    <Image
                        src={BannerImage}
                        width={350}
                        height={300}
                        alt="bannerImage"
                    />
            </div>

        </div>
            <div className='lg:w-1/2 w-full'>

        <OtpEmail/>
            </div>
       
        </div>
  )
}

export default OtpMobile
