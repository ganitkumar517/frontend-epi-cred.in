'use client'
import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { LinkedIn, Twitter, YouTube, Instagram, Facebook } from '@mui/icons-material';
import FooterLogo from '../../../public/image/Logo_&_Tagline.svg';
import Image from 'next/image';
import ExpertLogo from '../../../public/image/FooterExpert.svg';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import footerData from './footerContent.json';

const Footer = () => {

    const navigateTo = (path) => {
        console.log("hello");
    };

    return (
      <Box className="bg-[#F5F6F7] text-black py-20 px-16 mt-8 pb-10">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={4}>
            <Image src={FooterLogo} alt="Footer Logo" />
            <div className="rounded-10 w-[350px] h-36 my-10 flex border p-6">
              <div className="flex flex-col justify-between h-full">
                <p className="text-xs font-montserrat">
                  Know more about our loan options. Book a free counselling
                  session
                </p>
                <button className="bg-primary-300 p-2 rounded-10 w-36 text-xs text-white font-montserrat">
                  Speak to an expert
                </button>
              </div>
              <Image src={ExpertLogo} alt="Expert Logo" />
            </div>
            <Typography className="font-bold mb-2 text-base font-montserrat">
              Contact Us
            </Typography>
            <div>
              <span className="flex gap-2">
                <EmailOutlinedIcon /> {footerData.contact.email}
              </span>
              <span className="flex gap-2">
                <PhoneOutlinedIcon /> {footerData.contact.phone}
              </span>
            </div>
            <div className="my-8">
              <Typography className="font-bold mb-2 text-base font-montserrat">
                Follow us on social media
              </Typography>
              <div className="flex">
                <Typography
                  className="mr-2 cursor-pointer font-montserrat"
                  onClick={() => navigateTo("#")}
                >
                  <LinkedIn style={{ color: "#0e76a8" }} />
                </Typography>
                <Typography
                  className="mr-2 cursor-pointer font-montserrat"
                  onClick={() => navigateTo("#")}
                >
                  <Twitter style={{ color: "#1da1f2" }} />
                </Typography>
                <Typography
                  className="mr-2 cursor-pointer text-red-600 font-montserrat"
                  onClick={() => navigateTo("#")}
                >
                  <YouTube color="inherit" />
                </Typography>
                <Typography
                  className="mr-2 cursor-pointer font-montserrat"
                  onClick={() => navigateTo("#")}
                >
                  <Instagram style={{ color: "#bc2a8d" }} />
                </Typography>
                <Typography
                  className="mr-2 cursor-pointer font-montserrat"
                  onClick={() => navigateTo("#")}
                >
                  <Facebook style={{ color: "#3b5998" }} />
                </Typography>
              </div>
            </div>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Company
            </Typography>
            {footerData.company.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Services
            </Typography>
            {footerData.services.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Resources
            </Typography>
            {footerData.resources.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Our Tools
            </Typography>
            {footerData.tools.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
        </Grid>
        <hr className="h-0.5 bg-[#3A3A3A] mb-10"></hr>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Our Loan Partners
            </Typography>
            {footerData.loanPartners.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Our Scholarships
            </Typography>
            {footerData.scholarships.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Student Destinations
            </Typography>
            {footerData.destinations.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-2 font-montserrat">
              Courses
            </Typography>
            {footerData.courses.map((item, index) => (
              <Typography
                key={index}
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {item}
              </Typography>
            ))}
          </Grid>
        </Grid>
        <hr className="h-0.5 bg-[#3A3A3A] my-10"></hr>
        <Grid container spacing={4}>
          {footerData.locations.map((location, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Typography
                variant="h6"
                className="font-bold mb-2 font-montserrat"
              >
                <FmdGoodOutlinedIcon /> {location.city}
              </Typography>
              <Typography
                className="cursor-pointer hover:underline text-primary-300 font-montserrat"
                onClick={() => navigateTo("#")}
              >
                {location.address}
              </Typography>
            </Grid>
          ))}
        </Grid>
        <hr className="h-0.5 bg-[#3A3A3A] my-10"></hr>
        <Grid
          item
          xs={12}
          sm={6}
          md={2}
          className="flex gap-6 text-primary-300 pb"
        >
          <Typography className="cursor-pointer hover:underline font-montserrat">
            Terms & Conditions
          </Typography>
          <Typography
            className="cursor-pointer hover:underline font-montserrat"
            onClick={() => navigateTo("#")}
          >
            Privacy Policy
          </Typography>
          <Typography
            className="cursor-pointer hover:underline font-montserrat"
            onClick={() => navigateTo("#")}
          >
            Our Policies
          </Typography>
        </Grid>
      </Box>
    );
};

export default Footer;
