'use client'
import React, { useState } from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';
const FooterLogo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1757497453/logo_and_tagline_z5hxyn.webp";
import Image from 'next/image';
import ExpertLogo from '../../../public/image/FooterExpert.svg';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import footerData from './footerData.json';
import ClaimFormDialog from '../explore-more/ClaimFormDialog';
import XIcon from '@mui/icons-material/X';
import CounsellingDialog from '../common/forms/counselling/CounsellingDialog';

const getPath = (item: string): string => `/${item.split(' ').join('-').toLowerCase()}`;

const Footer = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);

    const handleButtonClick = () => {
        setDialogOpen(true);
    };

    const handleFormClose = () => {
        setDialogOpen(false);
    };

    return (
        <Box className="bg-[#ECEDEE] text-black py-20 xl:px-16 lg:px-16 px-8  pb-6 lg:pb-10 -mb-10" fontStyle={{ background: 'linear-gradient(180deg, #1D3357 0%, #43004F 100%)' }}>
            <Grid container spacing={3} className='justify-between'>
                <Grid item xs={12} sm={6} md={4} className="p-4 !pr-0">
                    <a className="flex justify-center md:justify-start mb-6" href='/'>
                        <Image src={FooterLogo} alt="EpiCred " width={260} height={100} className=" w-auto h-auto" />
                    </a>
                    <div className="bg-white rounded-2xl w-full md:w-[350px] md:mt-14 h-36 my-10 flex border p-6  " style={{ boxShadow: "0px 4px 4px 0px #0000001F" }}>
                        <div className="flex flex-col justify-between h-full">
                            <p className="text-xs !font-sarabun">
                                Know more about our loan options. Book a free counselling session
                            </p>
                            <CounsellingDialog isShow={isDialogOpen}
                                onClose={handleFormClose}
                                prize='Speak to Expert'
                                onClickName='Footer - Speak to Expert'>
                            </CounsellingDialog>
                            <button onClick={handleButtonClick} className="bg-custom-effect p-2 rounded-full max-w-44 text-xs text-white !font-sarabun">
                                Speak to an expert
                            </button>
                        </div>
                        <div className="flex justify-center items-center ml-4">
                            <Image src={ExpertLogo} alt="Expert Logo" />
                        </div>
                    </div>
                    <div className="my-16 social-media-div"> {/*desktop view*/}
                        <Typography className="font-bold mb-6 text-base !font-sarabun  text-[#E654FF] ">
                            Follow us on social media
                        </Typography>
                        <div className="flex gap-4   ">
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://www.linkedin.com/company/epicred/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <LinkedIn style={{ color: "#0e76a8", cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://x.com/EpiCredofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                            >
                                <XIcon style={{ color: "#E654FF", cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 text-red-600 !font-sarabun"
                                href="https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                            >
                                <YouTube color="inherit" style={{ cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA=="
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <Instagram style={{ color: "#bc2a8d", cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <Facebook style={{ color: "#3b5998", cursor: "pointer" }} />
                            </a>
                        </div>
                    </div>
                </Grid>
                <Grid item xs={12} sm={6} md={7} container spacing={3}
                    sx={{
                        display: {
                            xs: 'none',
                            sm: 'inline-flex',
                            md: 'inline-flex',
                            lg: 'inline-flex',
                            xl: 'inline-flex'
                        }
                    }}>
                    <Grid item xs={12} className='  ' sm={6} md={4} >
                        <Typography className="font-bold mb-2 !font-sarabun text-[#E654FF] ">
                            Company
                        </Typography>
                        {footerData.company.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                className="cursor-pointer hover:underline text-white !font-sarabun block"
                            >
                                {item.label}
                            </a>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography className="font-bold mb-2 !font-sarabun text-[#E654FF] ">
                            Contact Us
                        </Typography>
                        <div className="flex flex-col gap-2">
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <EmailOutlinedIcon />
                                <a
                                    href={`mailto:${footerData.contact.email}`}
                                    className="cursor-pointer hover:underline text-white !font-sarabun block"
                                >
                                    {footerData.contact.email}
                                </a>
                            </span>
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <PhoneOutlinedIcon />
                                <a
                                    href={`tel:91${footerData.contact.phone}`}
                                    className="cursor-pointer hover:underline text-white !font-sarabun block"
                                >
                                    +91 {footerData.contact.phone}
                                </a>
                            </span>
                        </div>
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography className="font-bold mb-2 !font-sarabun text-[#E654FF] ">
                            For queries directly reach at:
                        </Typography>
                        <div className="mb-2">
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <EmailOutlinedIcon />
                                <a
                                    href={`mailto:${footerData.contact2.email}`}
                                    className="cursor-pointer hover:underline text-white !font-sarabun"
                                >
                                    {footerData.contact2.email}
                                </a>
                            </span>
                        </div>
                        <div>
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <LinkedIn />
                                <a
                                    href={footerData.contact2.linkedln.href || "#"}
                                    className="cursor-pointer hover:underline text-white !font-sarabun"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {footerData.contact2.linkedln.name}
                                </a>
                            </span>
                        </div>
                    </Grid>
                </Grid>
                <div className='flex flex-row-reverse items-start gap-4 pl-5 tools-div'> {/*mobile view*/}
                    <div className=" mt-1">
                        <Typography className="font-bold mb-6 !text-sm !font-sarabun  text-[#E654FF] ">
                            Follow us on social media
                        </Typography>
                        <div className="flex gap-1 sm:gap-4   ">
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://www.linkedin.com/company/epicred/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <LinkedIn style={{ color: "#0e76a8", cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://x.com/EpiCredofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                            >
                                <XIcon style={{ color: "#E654FF", cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 text-red-600 !font-sarabun"
                                href="https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                            >
                                <YouTube color="inherit" style={{ cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA=="
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <Instagram style={{ color: "#bc2a8d", cursor: "pointer" }} />
                            </a>
                            <a
                                className="mr-2 !font-sarabun"
                                href="https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <Facebook style={{ color: "#3b5998", cursor: "pointer" }} />
                            </a>
                        </div>
                    </div>

                </div>
            </Grid>
            <div className='md:hidden mt-6'>
                <Grid item xs={12} sm={6} md={8} container spacing={3}>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography className="font-bold mb-2 !font-sarabun text-[#E654FF] ">
                            Contact Us
                        </Typography>
                        <div className="flex flex-col gap-2">
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <EmailOutlinedIcon />
                                <a
                                    href={`mailto:${footerData.contact.email}`}
                                    className="cursor-pointer hover:underline text-white !font-sarabun block"
                                >
                                    {footerData.contact.email}
                                </a>
                            </span>
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <PhoneOutlinedIcon />
                                <a
                                    href={`tel:91${footerData.contact.phone}`}
                                    className="cursor-pointer hover:underline text-white !font-sarabun block"
                                >
                                    +91 {footerData.contact.phone}
                                </a>
                            </span>
                        </div>
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography className="font-bold mb-2 !font-sarabun text-[#E654FF] ">
                            For queries directly reach at:
                        </Typography>
                        <div className="mb-2">
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <EmailOutlinedIcon />
                                <a
                                    href={`mailto:${footerData.contact2.email}`}
                                    className="cursor-pointer hover:underline text-white !font-sarabun"
                                >
                                    {footerData.contact2.email}
                                </a>
                            </span>
                        </div>
                        <div>
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <LinkedIn />
                                <a
                                    href={footerData.contact2.linkedln.href || "#"}
                                    className="cursor-pointer hover:underline text-white !font-sarabun"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {footerData.contact2.linkedln.name}
                                </a>
                            </span>
                        </div>
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4} >
                        <Typography className="font-bold mb-2 !font-sarabun text-[#E654FF] ">
                            Company
                        </Typography>
                        {footerData.company.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                className="cursor-pointer hover:underline text-white !font-sarabun block"
                            >
                                {item.label}
                            </a>
                        ))}
                    </Grid>
                </Grid>
            </div>
            <hr className="bg-[#3A3A3A] border-[#E654FF] mb-12 mt-12 md:mt-0"></hr>
            <Grid item xs={12} sm={6} md={2} className="flex gap-6 text-white justify-center">
                <a
                    className="cursor-pointer hover:underline !font-sarabun"
                    href={getPath("Terms & Conditions")}
                >
                    Terms & Conditions
                </a>
                <a
                    className="cursor-pointer hover:underline !font-sarabun"
                    href={getPath("Privacy Policy")}
                >
                    Privacy Policy
                </a>
            </Grid>
            <div className='text-[#E654FF] text-center mt-10 text-base'>
                <div className="flex justify-center items-center gap-4 text-xs lg:text-base">
                    <span>Made with <span className="heart-gradient cursor-pointer">♡</span> from <span className='font-bold'>EpiCred</span></span>
                    <p>©2025, All Rights Reserved</p>
                </div>
                <div className='my-2'>
                    <span className='text-[#E654FF]'>Powered by <span className='text-white'>Epischolar Edtech</span></span>
                </div>
            </div>
        </Box >
    );
};

export default Footer;