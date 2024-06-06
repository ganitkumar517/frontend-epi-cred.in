// components/Footer.js
'use client'
import React from 'react';
// import { useRouter } from 'next/router';
import { Box, Typography, Grid } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';
import FooterLogo from '../../../public/image/Logo_&_Tagline.svg'
import Image from 'next/image';
import ExpertLogo from '../../../public/image/FooterExpert.svg'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
const Footer = () => {
    // const router = useRouter();

    const navigateTo = (path) => {
        // router.push(path);
        console.log("hello")
    };

    return (
        <Box className="bg-[#F5F6F7] text-black py-20 px-16 mt-8">
            <Grid container spacing={4}>
                <Grid item xs={12} sm={6} md={4}>
                    <Image src={FooterLogo} />
                    <div className='rounded-10 w-[350px] h-36 my-10 flex border p-6'>
                        <div className='flex flex-col justify-between h-full'>
                            <p className='text-xs'>Know more about our loan options. Book a free counselling session</p>
                            <button className='bg-primary-300 p-2 rounded-10 w-36 text-xs text-white'>Speak to an expert</button>
                        </div>
                        <Image src={ExpertLogo} className='' />
                    </div>
                    <Grid item xs={12} sm={4} md={3}>
                        <Typography className="font-bold mb-2 text-base">
                            Contact Us
                        </Typography>
                        <div>
                            <span className='flex gap-2'>
                                <EmailOutlinedIcon /> info@epicred.in
                            </span>
                            <span className='flex gap-2'><PhoneOutlinedIcon /> 9877889609</span>
                        </div>

                    </Grid>
                    <Grid item xs={12} sm={4} md={3} className='my-8'>
                        <div className="font-bold mb-2 text-base w-64 ">
                            Follows us on social media
                        </div>
                        <div className="flex">
                            <Typography className="mr-2 cursor-pointer" onClick={() => navigateTo('#')}>
                                <LinkedIn style={{ color: '#0e76a8' }} />
                            </Typography>
                            <Typography className="mr-2 cursor-pointer" onClick={() => navigateTo('#')}>
                                <Twitter style={{ color: '#1da1f2' }} />
                            </Typography>
                            <Typography className="mr-2 cursor-pointer text-red-600" onClick={() => navigateTo('#')}>
                                <YouTube color="inherit" />
                            </Typography>
                            <Typography className="mr-2 cursor-pointer" onClick={() => navigateTo('#')}>
                                <Instagram style={{ color: '#bc2a8d' }} />
                            </Typography>
                            <Typography className="mr-2 cursor-pointer" onClick={() => navigateTo('#')}>
                                <Facebook style={{ color: '#3b5998' }} />
                            </Typography>
                        </div>
                    </Grid>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Company
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Home
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        About Us
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Refer & Earn
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Testimonials
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        FAQs
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Services
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Scholarships
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Credit Card
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Forex Card
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Flight Tickets
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Insurance
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Forex Transfers
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Sim Card
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Accomodations
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        GIC/Block Account/Bank Account
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Resources
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Blogs
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Webinars
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Offline Events
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Forums
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        FAQs
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Testimonials
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Our Tools
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        GPA Calculator
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Bank Comparison Tool
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        EMI Calculator
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Check Loan Eligibility
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Currency Converter
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Estimate Future Earnings
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Cost of Living Abroad Calculator
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Scholarship Predictor
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Loan Repayment Calculator
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Cost of Studying Abroad Calculator
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Interest Calculator
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        SOP Review
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Admit Predictor
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        University Compare
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        ROI Calculator
                    </Typography>
                </Grid>
            </Grid>
            <hr className='h-0.5 bg-[#3A3A3A] mb-10'></hr>
            <Grid container spacing={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Our Loan Partners
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Abroad Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Avanse Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Incred Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        HDFC Credila Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Axis Bank Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Auxilo Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Leap Finance Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        ICICI Bank Study Abroad Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Bank Of Baroda Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Prodigy Finance Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Mpower Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        CredenC Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        IDFC Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        J&K Bank Education Loan
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Union Bank Of India Education Loan
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Top Scholarships
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Chevening Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Eramus Mundus Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Rhode Scholarships
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Inlaks Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        DAAD Scholarship Germany
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        JN Tata Endowment Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Gates Cambrigde Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Narotam Sekhsaria Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Felix Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Aga Khan Foundation Scholarship
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Fulbright-Nehru Master’s Fellowship
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Top Dream Destination
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        US Student Loans
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Student Loan UK
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Student Loan Germany
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Student Loan Australia
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Student Loan France
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for Ireland
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Student Loan Canada
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan New Zealand
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        Top Courses
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for Pilot Training
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for BCA
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for Hotel Management
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for BDS
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for BDA
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for MBBS
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for MBA
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for BTech
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for Bsc Nursing
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for CA
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for UG/Bachelors/Diploma
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for PG/Masters/MBA
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Education Loan for PG Diploma
                    </Typography>
                </Grid>
            </Grid>
            <hr className='h-0.5 bg-[#3A3A3A] my-10'></hr>
            <Typography variant="h6" className="font-bold mb-6">
                Locate Us
            </Typography>
            <Grid container spacing={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        <FmdGoodOutlinedIcon />
                        Gurugram, Haryana
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        F12/8A, Golf Crse Rd, DLF Phase 1, Sector 26, Gurugram, Haryana 122009
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        <FmdGoodOutlinedIcon />
                        New Delhi, Delhi
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        55, Lane-2, Westend Marg, Saket, New Delhi, Delhi 110030
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        <FmdGoodOutlinedIcon />
                        Barnala, Punjab
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        Patti Rd, near Copy Wali Factory, Sas Nagar, Barnala, Punjab 148101
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="h6" className="font-bold mb-2">
                        <FmdGoodOutlinedIcon />
                        Chandigarh, Punjab
                    </Typography>
                    <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                        SCO- 250, 1st Floor, CP Square, near, Airport Rd, Sector 117, TDI, Kharar, Sahibzada Ajit Singh Nagar, Punjab 140301
                    </Typography>
                </Grid>
            </Grid>
            <hr className='h-0.5 bg-[#3A3A3A] my-10'></hr>
            <Grid item xs={12} sm={6} md={2} className='flex gap-4 text-primary-300'>
                <Typography className="cursor-pointer hover:underline">
                    Terms & Conditions
                </Typography>
                <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                    Privacy Policy
                </Typography>
                <Typography className="cursor-pointer hover:underline" onClick={() => navigateTo('#')}>
                    Our Policies
                </Typography>
            </Grid>
        </Box>
    );
};

export default Footer;
