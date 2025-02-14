'use client'
import React, { useState } from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';
const FooterLogo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731584312/HomePage/kgovgyoxxkjw23zngowt.svg";
import Image from 'next/image';
import ExpertLogo from '../../../public/image/FooterExpert.svg';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import footerData from './footerData.json';
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '../explore-more/ClaimFormDialog';
import Footer from '../../../public/icons/Footer.svg'

const FooterSection = () => {
    const router = useRouter();
    const navigateTo = (item: string): void => {
        router.push(item);
    };
    const [isDialogOpen, setDialogOpen] = useState(false);


    
    return (
        <Box className=" text-white py-20 xl:px-16 lg:px-16 px-8 pb-6 lg:pb-10 -mb-10"  style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}>
            <Grid container spacing={3}  className='p-4 flex flex-col md:flex-row justify-between' >
               
                    <div className="flex justify-center md:justify-start mb-6">
                        <Image src={Footer} alt="Footer Logo" width={100} height={100} className=" md:w-[350px] md:h-[150px] w-full h-full" />
                    </div>
                    <div className="text-white mt-20 md:mt-0">
                        <Typography className="font-bold mb-6 text-base !font-sarabun   ">
                            Follow us on social media
                        </Typography>
                        <div className="flex gap-4   ">
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.linkedin.com/company/epicred/")}
                            >
                                <LinkedIn style={{ color: "white" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://x.com/EpiCredofficial")}
                            >
                                <Twitter style={{ color: "white" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer text-red-600 !font-sarabun"
                                onClick={() => router.push("https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil")}
                            >
                                <YouTube style={{ color: "white" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA==")}
                            >
                                <Instagram style={{ color: "white" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL")}
                            >
                                <Facebook style={{ color: "white" }} />
                            </Typography>
                        </div>
                    </div>
                    
                    <div className="text-white mt-10 lg:mt-0">
                        <Typography className="font-bold mb-6 text-base !font-sarabun">
                            Contact Us
                        </Typography>

                        <span className="flex items-center gap-2 ">
                            <a
                                href={`mailto:${footerData.contact.email}`}
                                className="text-white py-1 rounded-md"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                            >
                                <EmailOutlinedIcon /> {footerData.contact.email}
                            </a>
                        </span>

                        <span className="flex items-center gap-2 ">
                            <a
                                href={`tel:+91${footerData.contact.phone}`}
                                className="text-white py-1 rounded-md"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                            >
                                <PhoneOutlinedIcon /> +91 {footerData.contact.phone}
                            </a>
                        </span>
                    </div>
            </Grid>
           
            <hr className=" bg-[#3A3A3A] my-12   "></hr>
            <Grid container spacing={4}>
                {footerData.locations.map((location, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index} className=' text-white '>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun  flex items-center">
                            <FmdGoodOutlinedIcon /> {location.city}
                        </Typography>
                        <Typography
                            className="cursor-pointer hover:underline  !font-sarabun"
                            onClick={() => navigateTo("#")}
                        >
                            {location.address}
                        </Typography>
                    </Grid>
                ))}
            </Grid>
            <hr className="bg-[#3A3A3A] my-12   "></hr>
            <Grid item xs={12} sm={6} md={2} className="flex gap-6 text-white justify-center">
                <Typography className="cursor-pointer hover:underline !font-sarabun   " onClick={() => navigateTo("/terms-&-conditions")}>
                    Terms & Conditions
                </Typography>
                <Typography className="cursor-pointer hover:underline !font-sarabun   " onClick={() => navigateTo("/privacy-policy")}>
                    Privacy Policy
                </Typography>
            </Grid>
            <div className='text-white text-center mt-10 text-base'>
                <div className="flex justify-center items-center gap-4 text-xs lg:text-base">
                    <span>Made with <span className="heart-gradient cursor-pointer">♡</span> from <span className='font-bold'>EpiCred</span></span>
                    <p>©2024, All Rights Reserved</p>
                </div>
                <div className='my-2 text-white'>
                    <span>Powered by <span >Epischolar Edtech</span></span>
                </div>
            </div>
        </Box >
    );
};

export default FooterSection;