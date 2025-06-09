'use client'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { generateUniqueIdsForHeadings } from '@/utils/blogContentHealper'
import tocbot from 'tocbot';
import { setTimeout } from 'timers'
import Image from 'next/image'
import { useGetAllTopicQuery, useGetBlogByIdForUserMutation, useGetBlogByIdMutation } from '@/store/api/blogApi'
import dayjs from 'dayjs'
import './style.css'
import { parse } from "node-html-parser";
import { Input, Button, Box, Grid, TextField, FormControl, Select, MenuItem, SelectChangeEvent } from "@mui/material";
import { LinkedIn, Facebook, WhatsApp, ContentCopy, Twitter } from '@mui/icons-material'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import Nav from '../common/Nav';
import Footer from '../common/Footer';
import XIcon from '@mui/icons-material/X';

// import NavBreadcrumbs from '@/app/blog/NavBreadCrumbs';


const tools = [
    'Admit Predictor',
    'AI Course Finder',
    'EMI Calculator',
    'University Compare Tool',
    'GRE Score Predictor',
    'GPA Calculator',
    'ROI Calculator',
    'Weather Abroad'
]

interface ShareUrls {
    linkedin: string;
    facebook: string;
    whatsapp: string;
    twitter: string;
}


const ViewChanges = ({ blog, setViewChanges }: { blog: any, setViewChanges: (value: boolean) => void }) => {
    const [contentWithIds, setContentWithIds] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
    const [activeHeading, setActiveHeading] = useState<string>("");


    useEffect(() => {
        if (blog) {
            const updatedContent = generateUniqueIdsForHeadings(blog);
            setContentWithIds(updatedContent);
        }
    }, [blog]);


    useEffect(() => {
        if (contentWithIds) {
            const initializeTocbot = () => {
                tocbot.destroy(); // Clear any previous instance

                // Wait for the DOM to be fully rendered
                requestAnimationFrame(() => {
                    tocbot.init({
                        tocSelector: '.toc',
                        contentSelector: '.blog-content',
                        headingSelector: 'h1, h2, h3, h4, h5, h6',
                        headingsOffset: 20,
                        scrollSmoothOffset: -130,
                        activeLinkClass: 'is-active-link',
                        throttleTimeout: 100,
                        // Update active heading on scroll
                        onClick: (e: Event) => {
                            const target = e.target as HTMLAnchorElement;
                            if (target.hash) {
                                setActiveHeading(target.hash.slice(1));
                            }
                        },
                    });

                    // Monitor scroll to update active heading
                    const handleScroll = () => {
                        const scrollPosition = window.scrollY;
                        let currentActive = '';
                        headings.forEach((heading) => {
                            const element = document.getElementById(heading.id);
                            if (element) {
                                const rect = element.getBoundingClientRect();
                                if (rect.top <= 150 && rect.top >= -rect.height) {
                                    currentActive = heading.id;
                                }
                            }
                        });
                        if (currentActive) {
                            setActiveHeading(currentActive);
                        }
                    };

                    window.addEventListener('scroll', handleScroll);

                    setTimeout(() => {
                        tocbot.refresh();
                    }, 500);

                    setLoading(false);

                    return () => {
                        window.removeEventListener('scroll', handleScroll);
                    };
                });
            };

            initializeTocbot();
        }

        return () => tocbot.destroy();
    }, [contentWithIds, headings]);

    const handleSelectChange = (event: SelectChangeEvent<string>) => {
        const selectedId = event.target.value;
        setActiveHeading(selectedId);
        const element = document.getElementById(selectedId);
        if (element) {
            const offset = 130; // Adjust based on nav height
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth',
            });
        }
    };
    const [showMore, setShowMore] = useState(false)
    const toolsToShow = showMore ? tools : tools.slice(0, 4)
    const currentUrl = typeof window !== "undefined" ? window.location.href : "";

    const shareUrls: ShareUrls = {
        'linkedin': `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}`,
        'facebook': `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
        'whatsapp': `https://wa.me/?text=${encodeURIComponent(currentUrl)}`,
        'twitter': `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=Check%20this%20out!`,
    };

    const handleShareClick = (platform: keyof ShareUrls) => {
        const shareUrl = shareUrls[platform];
        if (shareUrl) {
            // Open the appropriate share URL in a new tab
            window.open(shareUrl, "_blank");
        } else {
            console.warn(`Share URL not found for platform: ${platform}`);
            alert("Unable to share on this platform.");
        }
    };

    const handleCopyClick = () => {
        navigator.clipboard.writeText(currentUrl);
        alert("URL copied to clipboard!");
    };




    return (
        <>
            <Nav>
                <button onClick={() => setViewChanges(false)} className="py-2 m-4 rounded-lg font-bold w-40 bg-primary-500 text-white">
                    Back
                </button>
                <div id='blog-detail' className='home-page'>
                    <div className={`mx-6 `}>
                        {/* <div className='py-5 px-3'>
                        <NavBreadcrumbs blogName={blog?.title} />
                    </div> */}

                        <div className="flex justify-between sticky ">
                            <div className='flex xl:w-3/4 gap-6 w-full'>
                                <div className="hidden md:block max-w-64 p-4 pb-14  sticky h-screen top-14">
                                    <div className='flex justify-start items-center gap-4 pt-3 px-1 border-b w-[250px] mb-4 cursor-not-allowed'>
                                        <p className='text-[20px]'>Share</p>
                                        <LinkedIn style={{ color: "#1da1f2", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("linkedin")} />
                                        <Facebook style={{ color: "#1877F2", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("facebook")} />
                                        <WhatsApp style={{ color: "#1FAF38", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("whatsapp")} />
                                        <XIcon style={{ color: "#000000", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("twitter")} />
                                        <ContentCopy width={24} height={24} className='cursor-pointer' onClick={handleCopyClick} />
                                    </div>
                                    <p className=" text-[#3A3A3A] text-xl mb-7">TABLE OF CONTENT</p>
                                    <div className="toc"></div> {/* TOC will be generated here */}

                                </div>
                                <div className="p-4 w-full mt-4">
                                    {/* <h1 className="text-3xl my-5 font-bold text-[#3A3A3A]">{blog?.title}</h1> */}
                                    <div className='flex justify-between items-center lg:text-sm md:text-[10px] text-[8px]'>
                                        {/* <div className='text-neutral-600 flex items-center gap-1'>
                                        <FaCalendar className='text-[#07007D]' size={16} />
                                        {dayjs(blog?.updatedAt).format('dddd, D MMMM, YYYY')}
                                    </div>
                                    <div className='text-[#006400] flex items-center gap-1'>
                                        <FaClock className='text-[#07007D]' size={16} />
                                        {blog?.readTime + " min"}
                                    </div>
                                    <div className='text-neutral-600 flex items-center gap-1 cursor-pointer' >
                                        <FaUser className='text-[#07007D]' size={16} />
                                        <span className='cursor-default'>Written by: </span >
                                        <a
                                            href={`/writer-page/${blog?.overviewWriter?.slug}`}
                                            className="hover:underline text-[#6941C6]"
                                        >
                                            {blog?.userName.split(' ')[0]}
                                        </a>
                                    </div> */}
                                        {/* <div className='text-[#006400] flex items-center gap-1'>
                                        <FaEye className='text-[#07007D]' size={16} />
                                        {blog?.views + "+ reads"}
                                    </div> */}
                                    </div>
                                    {/* <div className='my-12'>
                                    <Image alt={blog?.thumbnailAlt || 'BLog Thumbnail'} src={blog?.thumbnail_url || "https://res.cloudinary.com/dydvnnl6r/image/upload/v1727241978/Blog/ohbndroceggjmofgmlzy.png"} width={800} height={500} className='object-cover w-full' priority layout="responsive" />
                                </div> */}
                                    <div className="md:hidden sticky top-14 z-10 bg-white  -mx-8 ">
                                        <FormControl fullWidth>
                                            <Select
                                                value={activeHeading}
                                                onChange={handleSelectChange}
                                                displayEmpty
                                                IconComponent={KeyboardArrowDownIcon}
                                                className='px-4'
                                                sx={{
                                                    height: '64px',
                                                    fontSize: '14px',
                                                    fontWeight: 600,
                                                    boxShadow: '0px 4px 24px 0px #4479CE40',
                                                    '& .MuiOutlinedInput-notchedOutline': {
                                                        border: 'none'
                                                    },
                                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                                        border: 'none'
                                                    },
                                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                        border: 'none'
                                                    },
                                                    '& .MuiSelect-select': {
                                                        whiteSpace: 'normal',
                                                        wordBreak: 'break-word'
                                                    },
                                                    '& .MuiSelect-icon': {
                                                        right: '16px'
                                                    }
                                                }}
                                                MenuProps={{
                                                    PaperProps: {
                                                        sx: {
                                                            maxHeight: 300,
                                                            '& .MuiMenuItem-root': {
                                                                whiteSpace: 'normal',
                                                                wordBreak: 'break-word'
                                                            }
                                                        }
                                                    }
                                                }}
                                            >
                                                <MenuItem value="" disabled>
                                                    Table of Contents
                                                </MenuItem>
                                                {headings.map((heading) => (
                                                    <MenuItem key={heading.id} value={heading.id}>
                                                        {heading.text}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </div>
                                    {contentWithIds &&
                                        <div
                                            className="blog-content"
                                            dangerouslySetInnerHTML={{ __html: contentWithIds }}
                                        />
                                    }
                                </div>
                            </div>
                            <div className="hidden xl:block max-w-xs p-4 h-screen sticky overflow-y-scroll top-14 pb-14 w-1/4">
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
                                                        <label className="mb-1 text-xs">Name</label>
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
                                                        <label className="mb-1 text-xs">Email</label>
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
                                                        <label className="-mb-4 text-xs">Mobile number</label>
                                                    </Grid>
                                                    <Grid item xs={4} className="!pt-0">
                                                        <FormControl fullWidth>
                                                            <Select
                                                                labelId="country-code-label"
                                                                id="outlined-select-currency"
                                                                value="IN"
                                                                onChange={() => { }}
                                                                sx={{ height: "30px", fontSize: '12px', width: "85px" }}
                                                            >
                                                                {[
                                                                    { code: 'IN', countryCode: '+91' }
                                                                ].map((currency) => (
                                                                    <MenuItem key={currency.code} value={currency.code} className="flex">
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
                                                <Box className="mt-4">
                                                    <div className="text-[11px] font-sarabun text-center">
                                                        By continuing, I have read EpiCred's <span className="text-[#3A71FF]">terms</span> and <span className="text-[#3A71FF]">privacy policy.</span>
                                                    </div>
                                                    <Box className="flex gap-4 justify-center mt-2">
                                                        <button type="submit" className="bg-custom-effect hover:scale-105 transition-custom py-3 text-xs px-5 w-60 rounded-lg text-white my-2 font-bold">
                                                            Continue Booking
                                                        </button>
                                                    </Box>
                                                    <Box className="mt-4">
                                                        <div className="text-[11px] font-sarabun text-center">
                                                            Already have an account? <span className="text-[#0099FF]">Click here</span>
                                                        </div>
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </div>
                                    </div>
                                </div>
                                <div className="border bg-white rounded-lg">
                                    <div className='p-3 w-full border-b'>
                                        <span className="font-bold">Our <span className='text-gradient'>Tools</span></span>
                                    </div>
                                    <div className="flex flex-col px-2">
                                        {toolsToShow.map((tool, index) => (
                                            <div key={index} className='flex items-center justify-between py-4 border-b'>
                                                <p className="text-sm">{tool}</p>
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
                    </div>
                </div>
                <Footer />
            </Nav>
        </>
    );
}

export default ViewChanges
