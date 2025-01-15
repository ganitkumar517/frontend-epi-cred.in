'use client'
import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';
const FooterLogo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731584312/HomePage/kgovgyoxxkjw23zngowt.svg";
import Image from 'next/image';
import ExpertLogo from '../../../public/image/FooterExpert.svg';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import footerData from '../common/footerContent.json';
import { useRouter } from 'next/navigation';
import ContactFormDialog from '../common/ContactFormDialog';

const FooterSection = () => {
    const router = useRouter();
    const navigateTo = (item: string): void => {
        const path = `/${item.split(' ').join('-').toLowerCase()}`; // Ensure absolute path by adding '/'
        router.push(path);
    };

    return (
        <Box className="bg-[#F5F6F7] text-black py-20 xl:px-16 lg:px-16 px-8 pb-6 lg:pb-10 -mb-10">
            <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={4} className="p-4 !pr-0">
                    <div className="flex justify-center md:justify-start mb-6">
                        <Image src={FooterLogo} alt="Footer Logo" width={100} height={100} className=" w-auto h-auto" />
                    </div>
                    <div className="bg-white rounded-2xl w-full sm:w-[350px] md:mt-14 h-36 my-10 flex border p-6  " style={{ boxShadow: "0px 4px 4px 0px #0000001F" }}>
                        <div className="flex flex-col justify-between h-full">
                            <p className="text-xs !font-sarabun">
                                Know more about our loan options. Book a free counselling session
                            </p>
                            <ContactFormDialog>
                                <button className="bg-custom-effect p-2 rounded-full max-w-44 text-xs text-white !font-sarabun">
                                    Speak to an expert
                                </button>
                            </ContactFormDialog>
                        </div>
                        <div className="flex justify-center items-center ml-4">
                            <Image src={ExpertLogo} alt="Expert Logo" />
                        </div>
                    </div>
                    <div className="my-16 social-media-div">
                        <Typography className="font-bold mb-6 text-base !font-sarabun   ">
                            Follow us on social media
                        </Typography>
                        <div className="flex gap-4   ">
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.linkedin.com/company/epicred/")}
                            >
                                <LinkedIn style={{ color: "#0e76a8" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://x.com/EpiCredofficial")}
                            >
                                <Twitter style={{ color: "#1da1f2" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer text-red-600 !font-sarabun"
                                onClick={() => router.push("https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil")}
                            >
                                <YouTube color="inherit" />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA==")}
                            >
                                <Instagram style={{ color: "#bc2a8d" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL")}
                            >
                                <Facebook style={{ color: "#3b5998" }} />
                            </Typography>
                        </div>
                        <div className="mt-16">
                            <Typography className="font-bold mb-6 text-base !font-sarabun">
                                Contact Us
                            </Typography>

                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <a
                                    href={`mailto:${footerData.contact.email}`}
                                    className="text-[#A906C5] py-1 rounded-md"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                                >
                                    <EmailOutlinedIcon /> {footerData.contact.email}
                                </a>
                            </span>

                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <a
                                    href={`tel:+91${footerData.contact.phone}`}
                                    className="text-[#A906C5] py-1 rounded-md"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                                >
                                    <PhoneOutlinedIcon /> +91 {footerData.contact.phone}
                                </a>
                            </span>
                        </div>
                    </div>
                </Grid>
                <Grid item xs={12} sm={6} md={8} container spacing={3}
                    sx={{
                        display: {
                            xs: 'none',
                            sm: 'inline-flex',
                            md: 'inline-flex',
                            lg: '-webkit-box',
                            xl: '-webkit-box'
                        }
                    }}>
                    <Grid item xs={12} className='  ' sm={6} md={4} >
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] ">
                            Company
                        </Typography>
                        {footerData.company.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] ">
                            Services
                        </Typography>
                        {footerData.services.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => router.push(`/services/${item.split(' ').join('-').toLowerCase()}`)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] ">
                            Resources
                        </Typography>
                        {footerData.resources.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                            Academic Tools
                        </Typography>
                        {footerData.academicTools.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                            Loan Tools
                        </Typography>
                        {footerData.loanTools.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                            Travel & Insurance Tools
                        </Typography>
                        {footerData.travelAndInsuranceTools.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                            Financial Planning Tools
                        </Typography>
                        {footerData.financialPlanningTools.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                    <Grid item xs={12} className='  ' sm={6} md={4}>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                            Utilities Tools
                        </Typography>
                        {footerData.utilitiesTools.map((item, index) => (
                            <Typography
                                key={index}
                                className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                onClick={() => navigateTo(item)}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Grid>
                </Grid>
                <div className='flex flex-row-reverse items-start px-5 tools-div'>
                    <div className="mb-16 mt-1">
                        <Typography className="font-bold mb-6 !text-sm !font-sarabun   ">
                            Follow us on social media
                        </Typography>
                        <div className="flex gap-1 sm:gap-4   ">
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.linkedin.com/company/epicred/")}
                            >
                                <LinkedIn style={{ color: "#0e76a8" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://x.com/EpiCredofficial")}
                            >
                                <Twitter style={{ color: "#1da1f2" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer text-red-600 !font-sarabun"
                                onClick={() => router.push("https://youtube.com/@epicred.official?si=cIZKbPW9n8dJFRil")}
                            >
                                <YouTube color="inherit" />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.instagram.com/epicred.in?igsh=MTBqNmptejBoeGY4cA==")}
                            >
                                <Instagram style={{ color: "#bc2a8d" }} />
                            </Typography>
                            <Typography
                                className="mr-2 cursor-pointer !font-sarabun"
                                onClick={() => router.push("https://www.facebook.com/profile.php?id=61565279232660&mibextid=ZbWKwL")}
                            >
                                <Facebook style={{ color: "#3b5998" }} />
                            </Typography>
                        </div>
                        <div className="  mt-16">
                            <Typography className="font-bold mb-6 !text-sm !font-sarabun">
                                Contact Us
                            </Typography>
                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <a href={`mailto:${footerData.contact.email}`} className="text-[#A906C5]">
                                    <EmailOutlinedIcon /> {footerData.contact.email}
                                </a>
                            </span>

                            <span className="flex items-center gap-2 text-[#A906C5]">
                                <a href={`tel:91${footerData.contact.phone}`} className="text-[#A906C5]">
                                    <PhoneOutlinedIcon /> +91 {footerData.contact.phone}
                                </a>
                            </span>
                        </div>
                    </div>
                    <Grid item xs={12} sm={6} md={8} container spacing={3}>
                        <Grid item xs={12} className='  ' sm={6} md={4} >
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] ">
                                Company
                            </Typography>
                            {footerData.company.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] ">
                                Services
                            </Typography>
                            {footerData.services.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => router.push(`/services/${item.split(' ').join('-').toLowerCase()}`)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] ">
                                Resources
                            </Typography>
                            {footerData.resources.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                                Academic Tools
                            </Typography>
                            {footerData.academicTools.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                                Loan Tools
                            </Typography>
                            {footerData.loanTools.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                                Travel & Insurance Tools
                            </Typography>
                            {footerData.travelAndInsuranceTools.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                                Financial Planning Tools
                            </Typography>
                            {footerData.financialPlanningTools.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                        <Grid item xs={12} className='  ' sm={6} md={4}>
                            <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                                Utilities Tools
                            </Typography>
                            {footerData.utilitiesTools.map((item, index) => (
                                <Typography
                                    key={index}
                                    className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                                    onClick={() => navigateTo(item)}
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Grid>
                    </Grid>
                </div>
            </Grid>
            <hr className=" bg-[#3A3A3A] my-12   "></hr>
            <Grid container spacing={4}>
                <Grid item xs={12} className='  ' sm={6} md={3}>
                    <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                        Our Loan Partners
                    </Typography>
                    {footerData.loanPartners.map((item, index) => (
                        <Typography
                            key={index}
                            className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                            onClick={() => router.push(`/bank?name=${item.split(' ').join('-').toLowerCase()}`)}
                        >
                            {item}
                        </Typography>
                    ))}

                </Grid>
                <Grid item xs={12} className='  ' sm={6} md={3}>
                    <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                        Top Scholarships
                    </Typography>
                    {footerData.scholarships.map((item, index) => (
                        <Typography
                            key={index}
                            className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                            onClick={() => router.push(`/services/scholarships/${item.split(' ').join('-').toLowerCase()}`)}
                        >
                            {item}
                        </Typography>
                    ))}
                </Grid>
                <Grid item xs={12} className='  ' sm={6} md={3}>
                    <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                        Top Dream Destinations
                    </Typography>
                    {footerData.destinations.map((item, index) => (
                        <Typography
                            key={index}
                            className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                            onClick={() => router.push(`/country-page?name=${item.split(' ').join('-').toLowerCase()}`)}
                        >
                            {item}
                        </Typography>
                    ))}
                </Grid>
                <Grid item xs={12} className='  ' sm={6} md={3}>
                    <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A]">
                        Most Popular Courses
                    </Typography>
                    {footerData.courses.map((item, index) => (
                        <Typography
                            key={index}
                            className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                            onClick={() => navigateTo(item)}
                        >
                            {item}
                        </Typography>
                    ))}
                </Grid>
            </Grid>
            <hr className=" bg-[#3A3A3A] my-12   "></hr>
            <Grid container spacing={4}>
                {footerData.locations.map((location, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index} className='  '>
                        <Typography variant="h6" component="h2" className="font-bold mb-2 !font-sarabun text-[#3A3A3A] flex items-center">
                            <FmdGoodOutlinedIcon /> {location.city}
                        </Typography>
                        <Typography
                            className="cursor-pointer hover:underline text-[#2458CC] !font-sarabun"
                            onClick={() => navigateTo("#")}
                        >
                            {location.address}
                        </Typography>
                    </Grid>
                ))}
            </Grid>
            <hr className="bg-[#3A3A3A] my-12   "></hr>
            <Grid item xs={12} sm={6} md={2} className="flex gap-6 text-[#2458CC] justify-center">
                <Typography className="cursor-pointer hover:underline !font-sarabun   " onClick={() => navigateTo("Terms & Conditions")}>
                    Terms & Conditions
                </Typography>
                <Typography className="cursor-pointer hover:underline !font-sarabun   " onClick={() => navigateTo("Privacy Policy")}>
                    Privacy Policy
                </Typography>
            </Grid>
            <div className='text-[#3A3A3A] text-center mt-10 text-base'>
                <div className="flex justify-center items-center gap-4 text-xs lg:text-base">
                    <span>Made with <span className="heart-gradient cursor-pointer">♡</span> from <span className='font-bold'>EpiCred</span></span>
                    <p>©2024, All Rights Reserved</p>
                </div>
                <div className='my-2'>
                    <span className='text-[#5a5a5a]'>Powered by <span className='text-[#2458CC]'>Epischolar Edtech</span></span>
                </div>
            </div>
        </Box >
    );
};

export default FooterSection;