'use client';
import React, { useState, useEffect, useRef } from 'react';
import NavBreadcrumbs from './NavBreadCrumbs';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import {
    Box,
    Button,
    MenuItem,
    TextField,
    Typography,
    Select,
    FormControl,
    InputLabel,
    Grid,
} from '@mui/material';
import RelatedBlog from './RelatedBlog';
import { ContentCopy, Facebook, LinkedIn, WhatsApp, YouTube } from '@mui/icons-material';


// Static Table of Contents
const tableOfContents = [
    { id: 'section1', text: '1. Understanding The Importance Of Cost Of Living Index For Students' },
    { id: 'section2', text: '2. What Factors Contribute To The Cost Of Living Abroad?' },
    { id: 'section2-1', text: '2.1. Cost Of Accomodation' },
    { id: 'section2-2', text: '2.2. Food' },
    { id: 'section2-3', text: '2.3. Transport' },
    { id: 'section2-4', text: '2.4. Utilities' },
    { id: 'section2-5', text: '2.5. Entertainment' },
    { id: 'section2-6', text: '2.6. Health Insurance' },
    { id: 'section2-7', text: '2.7. Miscellaneous Cost' },
    { id: 'section3', text: '3. How Does A Cost Of Living Calculator Work?' },
    { id: 'section4', text: '4. Cost Of Living Based On Different Countries' },
    { id: 'section5', text: '5. What Costs Are Covered Under Education Loans?' },
    { id: 'section5-1', text: '5.1. Key Things To Remember When Applying For Education Loans' },
    { id: 'section5-1-1', text: '5.1.1. Loan Amount Limitation' },
    { id: 'section5-1-2', text: '5.1.2. Documentation Required' },
    { id: 'section5-1-3', text: '5.1.3. Disbursement Plan' },
    { id: 'section6', text: '6. Conclusion' }
]

// Static Blog Content
const blogContent = [
    { id: 'section1', title: '1. Understanding The Importance Of Cost Of Living Index For Students', content: 'Traveling abroad to study can be a tedious. It involves a million nitty gritties, from understanding the application process to smoothing out the financial details and then further understanding the prospects of your course. Added to this is the stress of managing your living expenses and deciphering how much you need to save to study abroad. All of this combined can be overwhelming for a student.Estimating how much you need to save to get your graduate or masters degree can be a humongous task, especially when the country you are traveling to has different culture, prices, and cost of living. However, we at Epicred have come up with a simple solution: all you need to do is fix a few parameters and we come up with the estimated budget for your living expenses, with our Cost Of Living Calculator. This blog will tell you everything that you need to know about the Cost Of Living Calculator and how to manage the cost of living when living abroad.' },
    { id: 'section2', title: '2. What Factors Contribute To The Cost Of Living Abroad?', content: 'Content for section 2...' },
    { id: 'section2-1', title: '2.1. Cost Of Accomodation', content: 'Content for section 2-1...' },
    { id: 'section2-2', title: '2.2. Food', content: 'Content for section 2-2...' },
    { id: 'section2-3', title: '2.3 Transport', content: 'Content for section 2-3...' },
    { id: 'section2-4', title: '2.4. Utilities', content: 'Content for section 2-4...' },
    { id: 'section2-5', title: '2.5. Entertainment', content: 'Content for section 2-5...' },
    { id: 'section2-6', title: '2.6. Health Insurance', content: 'Content for section 2-6...' },
    { id: 'section2-7', title: '2.7. Miscellaneous Cost', content: 'Content for section 2-7...' },
    { id: 'section3', title: '3. How Does A Cost Of Living Calculator Work?', content: 'Content for section 3...' },
    { id: 'section4', title: '4. Cost Of Living Based On Different Countries', content: 'Content for section 4...' },
    { id: 'section5', title: '5. What Costs Are Covered Under Education Loans?', content: 'Content for section 5...' },
    { id: 'section5-1', title: '5.1. Key Things To Remember When Applying For Education Loans', content: 'Content for section 5-1...' },
    { id: 'section5-1-1', title: '5.1.1. Loan Amount Limitation', content: 'Content for section 5-1-1...' },
    { id: 'section5-1-2', title: '5.1.2. Documentation Required', content: 'Content for section 5-1-2...' },
    { id: 'section5-1-3', title: '5.1.3 Disbursement Plan', content: 'Content for section 5-1-3...' },
    { id: 'section6', title: '6. Conclusion', content: 'Content for section 6...' }
]

const tools = [
    'Cost of living abroad',
    'SOP Generator',
    'EMI Calculator',
    'Health Insurance Comparison',
    'Tool 5',
    'Tool 6',
    'Tool 7',
    'Tool 8',
    'Tool 9',
    'Tool 10'
]

const BlogData = () => {
    const [showMore, setShowMore] = useState(false)
    const toolsToShow = showMore ? tools : tools.slice(0, 4)

    const [selectedContent, setSelectedContent] = useState("section1");
    const observer = useRef<IntersectionObserver | null>(null);

    const scrollToSection = (id: string) => {
        setSelectedContent(id);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    const handleCopyClick = () => {
        navigator.clipboard.writeText(typeof window !== "undefined" ? window.location.href : "")
            .then(() => alert('Link copied to clipboard!'))
            .catch((err) => console.error('Error copying text: ', err));
    };
    ``
    useEffect(() => {
        const handleIntersection = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setSelectedContent(entry.target.id);
                }
            });
        };

        observer.current = new IntersectionObserver(handleIntersection, {
            root: null,
            rootMargin: '0px',
            threshold: 1
        });

        const elements = blogContent.map(section => document.getElementById(section.id));
        elements.forEach(el => {
            if (el) {
                observer.current?.observe(el);
            }
        });

        return () => {
            elements.forEach(el => {
                if (el) {
                    observer.current?.unobserve(el);
                }
            });
        };
    }, []);

    return (
        <div className='mx-6'>
            <div className='py-5 px-3'>
                <NavBreadcrumbs />
            </div>
            <div className='flex justify-start h-screen sticky overflow-y-scroll items-center gap-4 py-2 px-2 border-b w-[250px] '>
                <p className='text-[20px]'>Share</p>
                <LinkedIn style={{ color: "#1da1f2" }} width={24} height={24} />
                <Facebook style={{ color: "#1877F2" }} width={24} height={24} />
                <WhatsApp style={{ color: "#1FAF38" }} width={24} height={24} />
                <YouTube style={{ color: "#FF0000" }} width={24} height={24} />
                <ContentCopy width={24} height={24} className='cursor-pointer' onClick={handleCopyClick} />
            </div>
           
            <div className="flex justify-between sticky ">
                   
                <div className='flex w-3/4'>
                    <div className="max-w-64 p-4 pb-14 h-screen sticky overflow-y-scroll top-14">
                        <h2 className="text-[20px]  text-[#3A3A3A]">TABLE OF CONTENT</h2>
                        <ul className="mt-4 space-y-3 py-2 top-0 text-[16px]">
                            {tableOfContents.map((item) => (
                                <li
                                    key={item.id}
                                    className={`cursor-pointer hover:underline text-[#3A3A3A] hover:text-black ${selectedContent === item.id ? "font-bold" : ""}`}
                                    onClick={() => scrollToSection(item.id)}
                                >
                                    {item.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-4 w-full">
                        <h1 className="text-3xl font-bold text-[#3A3A3A]">My Blog Post Title</h1>
                        {blogContent.map((section) => (
                            <div key={section.id} id={section.id} className="py-8 space-y-2 h-auto text-[#3A3A3A] text-justify">
                                <h2 className={
                                    section.id.startsWith('section2-') || section.id.startsWith('section5-1')
                                        ? 'text-xl font-bold'
                                        : 'text-2xl font-bold'
                                }>
                                    {section.title}
                                </h2>
                                <p>{section.content}</p>
                            </div>
                        ))}
                         
                    </div>


                </div>
                <div className="max-w-xs p-4 h-screen sticky overflow-y-scroll top-14 pb-14  w-1/4">
                    <div className='py-3'>

                        <div className="border bg-white rounded-lg ">
                            <div className="p-3 w-full ">
                                <span className="font-bold">
                                    Book a live counselling session, For
                                    <span className="text-gradient ml-2">Free !</span>
                                </span>
                            </div>
                            <div className="p-3">
                                <Box component="form" onSubmit={(event) => event.preventDefault()} sx={{ mt: 1 }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12}>
                                            <label className="mb-1 text-xs wow animate__animated animate__fadeInUp">Name</label>
                                            <TextField
                                                required
                                                fullWidth
                                                id="name"
                                                name="name"
                                                autoComplete="name"
                                                placeholder="Enter your Name"
                                                InputProps={{ sx: { height: '30px' } }}
                                                inputProps={{ style: { fontSize: '12px', padding: '6px 8px' } }}
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <label className="mb-1 text-xs wow animate__animated animate__fadeInUp">Email</label>
                                            <TextField
                                                required
                                                fullWidth
                                                id="email"
                                                name="email"
                                                autoComplete="email"
                                                placeholder="Enter your Email"
                                                InputProps={{ sx: { height: '30px' } }}
                                                inputProps={{ style: { fontSize: '12px', padding: '6px 8px' } }}
                                            />
                                        </Grid>
                                        <Grid item xs={10}>
                                            <label className="wow animate__animated animate__fadeInUp -mb-4 text-xs">Mobile number</label>
                                        </Grid>
                                        <Grid item xs={4} className="!pt-0 ">
                                            <FormControl fullWidth>
                                                <Select
                                                    labelId="country-code-label"
                                                    id="outlined-select-currency"
                                                    value="IN"
                                                    onChange={() => { }}
                                                    sx={{ height: "30px", fontSize: '12px', width: "85px" }}
                                                // inputProps={{ style: { height: '30px', padding: '6px 8px', fontSize: '2px' } }}


                                                >
                                                    {[
                                                        { code: 'IN', countryCode: '+91' }
                                                    ].map((currency) => (
                                                        <MenuItem key={currency.code} value={currency.code} className="flex ">
                                                            <img
                                                                src={`https://flagsapi.com/${currency.code.toUpperCase()}/flat/24.png`}
                                                                alt={`${currency.countryCode} flag`}
                                                                style={{ marginRight: "1px", width: "24px", height: "24px" }}
                                                            />
                                                            {currency.countryCode}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={8} className="!pt-0">
                                            <TextField
                                                required
                                                fullWidth
                                                id="mobile"
                                                name="mobile"
                                                autoComplete="tel"
                                                placeholder=" Mobile Number"
                                                InputProps={{
                                                    sx: { height: '30px', fontSize: '12px', padding: '6px 8px' },
                                                }}
                                            />
                                        </Grid>
                                    </Grid>
                                    <div className="mt-2 text-[11px] font-sarabun">
                                        An OTP will be sent to this number for verification.
                                    </div>
                                    <Box className="mt-4 ">
                                        <div className="text-[11px] font-sarabun text-center">
                                            By continuing, I have read Epicred’s <span className="text-[#3A71FF]">terms</span> and <span className="text-[#3A71FF]">privacy policy.</span>
                                        </div>
                                        <Box className="flex gap-4 justify-center mt-2 wow animate__animated animate__fadeInUp">
                                            <button type="submit" className="bg-custom-effect hover:scale-105 transition-custom py-3 text-xs px-5 w-60 rounded-lg text-white my-2 font-bold">
                                                Continue Booking
                                            </button>
                                        </Box>
                                        <Box className="mt-4 wow animate__animated animate__fadeInUp">
                                            <div className=" text-[11px] font-sarabun text-center">
                                                Already have an account? <span className="text-[#0099FF]">Click here</span>
                                            </div>
                                        </Box>
                                    </Box>
                                </Box>
                            </div>
                        </div>

                    </div>
                    <div className="border bg-white rounded-lg ">
                        <div className='p-3 w-full border-b'>
                            <span className="font-bold">Our <span className='text-gradient'>Tools</span></span>
                        </div>
                        <div className="flex flex-col px-2">
                            {toolsToShow.map((tool, index) => (
                                <div key={index} className='flex items-center justify-between py-4 border-b'>
                                    <h3 className="text-sm">{tool}</h3>
                                    <ArrowForwardIosIcon fontSize='small' className='text-[#140503] w-3' />
                                </div>
                            ))}
                            <div
                                className="py-4 text-[#4479CE] cursor-pointer text-xs"
                                onClick={() => setShowMore(!showMore)}
                            >
                                {showMore ? <div className='flex items-center gap-2'><RemoveCircleOutlineIcon fontSize='small' />Show less tools</div> : <div className='flex items-center gap-2'><AddCircleOutlineIcon fontSize='small' />Show more tools</div>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-10'>

                <RelatedBlog />
            </div>
        </div>
    );
};

export default BlogData;
