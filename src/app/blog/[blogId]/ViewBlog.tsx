'use client'
import { LinkedIn, Facebook, WhatsApp, ContentCopy, Twitter } from '@mui/icons-material'
import { Box, Grid, TextField, FormControl, Select, MenuItem, SelectChangeEvent } from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { tableOfContents } from '../constant'
import NavBreadcrumbs from '../NavBreadCrumbs'
import RelatedBlog from '../RelatedBlog'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { generateUniqueIdsForHeadings } from '@/utils/blogContentHealper'
import Image from 'next/image'
import { useGetAllBlogQuery, useGetBlogByIdMutation } from '@/store/api/blogApi'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import dayjs from 'dayjs'
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DescriptionIcon from '@mui/icons-material/Description';
import VisibilityIcon from '@mui/icons-material/Visibility';
import './style.css'
import XIcon from '@mui/icons-material/X';
import Loading from '../loading'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import RecentBlog from './RecentBlog'
import { useContactFormMutation } from '@/store/api/homeApi'
import toast from 'react-hot-toast'
import Heading from '@/components/home/Heading'
import BlogTagsSection from './blogTagsSection'

const tools = [
    { name: 'Cost of living abroad', url: '/living-calculator' },
    { name: 'SOP Generator', url: '/sop-generator' },
    { name: 'EMI Calculator', url: '/education-loan-emi-calculator' },
    { name: 'Health Insurance Comparison', url: '/health-insurance-compare' },
    { name: 'GPA Calculator', url: '/gpa-calculator' },
    { name: 'Loan Repayment Calculator', url: '/loan-repayment-calculator' },
    { name: 'Weather Abroad', url: '/weather-abroad' },
    { name: 'Budget Calculator', url: '/budget-calculator' },
];

interface ShareUrls {
    linkedin: string;
    facebook: string;
    whatsapp: string;
    twitter: string;
}

interface ISelectedChips {
    id: string,
    color: string,
    name: string
}

const ViewBlog = () => {
    const { blogId } = useParams()
    const [getBlogById, { isLoading }] = useGetBlogByIdMutation();
    const [contactForm, { isLoading: isContactLoading }] = useContactFormMutation();
    const [blog, setBlog] = useState<any>(null)
    const [contentWithIds, setContentWithIds] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const [headings, setHeadings] = useState<{ id: string; text: string; number: string; level: number, tag: string, isFirstInGroup: boolean, isLastInGroup: boolean }[]>([]);
    const [activeHeading, setActiveHeading] = useState<string>("");
    const { data: fetchedBlog, isLoading: isLoadingRecent } = useGetAllBlogQuery(null);
    // Contact form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        countryCode: 'IN',
        mobile: '',
    });

    useEffect(() => {
        (async () => {
            const res = await getBlogById({ blogSlug: blogId });
            setBlog(res?.data?.data);
        })();
    }, [blogId, getBlogById]);

    useEffect(() => {
        if (blog?.content) {
            const updatedContent = generateUniqueIdsForHeadings(blog.content);
            setContentWithIds(updatedContent);

            const parser = new DOMParser();
            const doc = parser.parseFromString(updatedContent, 'text/html');
            const headingElements = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');

            let h2Counter = 0;
            let h3Counter = 0;
            let h4Counter = 0;

            const headingList: {
                id: string;
                text: string;
                number: string;
                level: number;
                tag: string;
                isFirstInGroup?: boolean;
                isLastInGroup?: boolean;
            }[] = [];

            Array.from(headingElements).forEach((el) => {
                const level = parseInt(el.tagName.charAt(1), 10);
                const id = el.id;
                const text = el.textContent?.trim() || '';
                const tag = el.tagName;

                if (level === 2) {
                    h2Counter += 1;
                    h3Counter = 0;
                    h4Counter = 0;
                    headingList.push({ id, text, number: `${h2Counter}.`, level, tag });
                } else if (level === 3) {
                    h3Counter += 1;
                    h4Counter = 0;
                    headingList.push({ id, text, number: `${h2Counter}.${h3Counter}.`, level, tag });
                } else if (level === 4) {
                    h4Counter += 1;
                    headingList.push({ id, text, number: `${h2Counter}.${h3Counter}.${h4Counter}.`, level, tag });
                }
            });

            // Mark first and last elements in each same-tag group
            for (let i = 0; i < headingList.length; i++) {
                const current = headingList[i];
                const prev = headingList[i - 1];
                const next = headingList[i + 1];

                const isSameAsPrev = prev?.tag === current.tag;
                const isSameAsNext = next?.tag === current.tag;

                headingList[i].isFirstInGroup = !isSameAsPrev && (current.tag === 'H3' || current.tag === 'H4');
                headingList[i].isLastInGroup = !isSameAsNext && (current.tag === 'H3' || current.tag === 'H4');
            }

            setHeadings(headingList as typeof headings);
        }
    }, [blog?.content]);

    useEffect(() => {
        if (contentWithIds) {
            setActiveHeading(headings[0]?.id)
            const handleScroll = () => {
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
            handleScroll();
        }
        setLoading(false);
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

    useEffect(() => {
        if (!activeHeading) return;

        const tocItem = document.querySelector(`.toc-item-${activeHeading}`) as HTMLElement;
        const tocContainer = document.querySelector('.toc-scroll-container') as HTMLElement;

        if (tocItem && tocContainer) {
            const offset = 40; // ⬅️ Extra scroll space (in px)

            const containerTop = tocContainer.getBoundingClientRect().top;
            const itemTop = tocItem.getBoundingClientRect().top;
            const currentScroll = tocContainer.scrollTop;

            const scrollDistance = itemTop - containerTop;

            tocContainer.scrollTo({
                top: currentScroll + scrollDistance - offset,
                behavior: 'smooth',
            });
        }
    }, [activeHeading]);

    const [showMore, setShowMore] = useState(false)
    const toolsToShow = showMore ? tools : tools.slice(0, 4)
    const currentUrl =
        typeof window !== "undefined" ? window.location.href : "";

    const shareUrls: ShareUrls = {
        'linkedin': `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}`,
        'facebook': `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
        'whatsapp': `https://wa.me/?text=${encodeURIComponent(currentUrl)}`,
        'twitter': `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=Check%20this%20out!`,
    };

    const handleShareClick = (platform: keyof ShareUrls) => {
        const shareUrl = shareUrls[platform];
        if (shareUrl) {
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

    const extractJsonFromScript = (scriptContent: string) => {
        try {
            const match = scriptContent.match(/<script[^>]*>([\s\S]*?)<\/script>/);
            if (match && match[1]) {
                return match[1].trim();
            }
            return scriptContent;
        } catch (error) {
            console.error('Error extracting JSON from script:', error);
            return '';
        }
    };

    // Contact form handlers
    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name as string]: value,
        }));
    };

    const handleCountryCodeChange = (event: SelectChangeEvent<string>) => {
        setFormData((prev) => ({
            ...prev,
            countryCode: event.target.value,
        }));
    };

    const handleContactFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Basic validation
        if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim()) {
            toast.error('Please fill all required fields.', { style: { marginTop: "80px" } });
            return;
        }
        // Optionally, add more validation here

        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                countryCode: formData.countryCode,
                phoneNumber: formData.mobile,
                number: `${formData.countryCode}-${formData.mobile}`,
                service: "Counselling",
                onClickName: 'blog page counselling form',
                leadBySource: window.location.href
            };
            const res = await contactForm(payload as any).unwrap();
            toast.success('Booking successful! We will contact you soon.', { style: { marginTop: "80px" } });
            setFormData({
                name: '',
                email: '',
                countryCode: 'IN',
                mobile: '',
            });
        } catch (err: any) {
            toast.error(err?.data?.message || 'Something went wrong. Please try again.', { style: { marginTop: "80px" } });
        }
    };

    function encodeTagName(tagName: string) {
        return tagName.replace(/ /g, '+');
    }

    const handleTagSelect = (tag: ISelectedChips | undefined) => {
        if (!tag) {
            router.push('/blog');
            return;
        }
        const cleanTagId = encodeTagName(tag.name);
        router.push(`/blog?filter=true&tag_id=${cleanTagId}`);
    };


    const articleSchema = blog ? {
        "@context": "https://schema.org",
        "@type": "Article",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://epicred.in/blog/${blog?.slug_url || ""}`
        },
        "headline": blog?.metaTitle || blog?.title || "",
        "description": blog?.metaDescription || blog?.summary || "",
        "dateModified": blog?.updatedAt || new Date().toISOString(),
        "image": blog?.thumbnail_url ? [blog?.thumbnail_url] : ["https://epicred.in/default-image.jpg"], // fallback image
        "author": {
            "@type": "Person",
            "name": blog?.overviewWriter?.name || "EpiCred Author",
            "url": blog?.overviewWriter?.slug
                ? `https://epicred.in/writer-page/${blog?.overviewWriter?.slug}`
                : "https://epicred.in/about-us"
        },
        "publisher": {
            "@type": "Organization",
            "name": "EpiCred",
            "logo": {
                "@type": "ImageObject",
                "url": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"
            }
        }
    } : null;

    const breadcrumbSchema = blog ? {
        "@context": "https://schema.org/",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "EpiCred - Home page",
                "item": "https://epicred.in/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "EpiCred Blogs",
                "item": "https://epicred.in/blog"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": blog.title || "Blog",
                "item": `https://epicred.in/blog/${blog.slug_url || ""}`
            }
        ]
    } : null;

    const metaData = blog?.metaData ? extractJsonFromScript(blog.metaData) : "";
    // Only use schemaData if it contains "@context": "https://schema.org"
    let schemaData = metaData;

    if (loading || isLoading) {
        return (
            <Loading />
        );
    }
    return (
        <>
            {schemaData && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: schemaData }}
                />
            )}
            {articleSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(articleSchema),
                    }}
                />
            )}
            {breadcrumbSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(breadcrumbSchema),
                    }}
                />
            )}
            <Nav>
                <div className='home-page'>
                    <div className={`${loading ? "block" : "hidden"}`}>
                        <div className="absolute top-1/2 left-1/2">
                            <div
                                className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                                role="status"
                            >
                                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                                    Loading...
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className={`mx-4 `}>
                        <div className='py-5 pb-0 md:pb-5'>
                            <NavBreadcrumbs blogName={blog?.title} />
                        </div>

                        {/* Mobile ToC Select Dropdown */}


                        <div id='blog-detail' className="flex justify-between sticky">
                            <div className='flex gap-6 w-full'>
                                <div className="hidden md:block max-w-64 p-4 pb-14 sticky h-screen top-14">
                                    <div className='flex justify-start items-center gap-4 py-3 px-1 border-b w-[250px] '>
                                        <p className='text-[20px]'>Share</p>
                                        <LinkedIn style={{ color: "#1da1f2", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("linkedin")} />
                                        <XIcon style={{ color: "#000000", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("twitter")} />
                                        <Facebook style={{ color: "#1877F2", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("facebook")} />
                                        <WhatsApp style={{ color: "#1FAF38", cursor: "pointer" }} width={24} height={24} onClick={() => handleShareClick("whatsapp")} />
                                        <ContentCopy width={24} height={24} className='cursor-pointer' onClick={handleCopyClick} />
                                    </div>
                                    <p className=" text-xl mb-6">TABLE OF CONTENT</p>
                                    <div className='h-[70vh] pr-2 overflow-auto toc-scroll-container flex flex-col gap-8'>
                                        {(() => {
                                            // New grouping logic: every H2 is its own group, and all non-H2s between H2s are their own group
                                            const filteredHeadings = headings.filter(
                                                (heading) => heading.tag !== 'H5' && heading.tag !== 'H6'
                                            );
                                            const groups: Array<Array<typeof headings[0]>> = [];
                                            let currentGroup: Array<typeof headings[0]> = [];

                                            filteredHeadings.forEach((heading, idx) => {
                                                if (heading.tag === 'H2') {
                                                    // If there is a current group, push it before starting new H2 group
                                                    if (currentGroup.length > 0) {
                                                        groups.push(currentGroup);
                                                        currentGroup = [];
                                                    }
                                                    // H2 is always a single-item group
                                                    groups.push([heading]);
                                                } else {
                                                    currentGroup.push(heading);
                                                }
                                            });
                                            // Push any trailing non-H2 group
                                            if (currentGroup.length > 0) {
                                                groups.push(currentGroup);
                                            }

                                            // Find all H2s for first/other logic
                                            const h2Headings = filteredHeadings.filter((h) => h.tag === 'H2');
                                            const firstH2Id = h2Headings[0]?.id;

                                            return groups.map((group, groupIdx) => (
                                                <div className=' flex flex-col gap-3' key={group.map(h => h.id).join('-group')}>
                                                    {group.map((heading, idx) => {
                                                        return (
                                                            <div
                                                                key={heading.id}
                                                                className={`relative pl-3 toc-item-${heading.id} `}
                                                            >
                                                                <p
                                                                    onClick={() => {
                                                                        const el = document.getElementById(heading.id);
                                                                        if (el) {
                                                                            const yOffset = -90;
                                                                            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                                                                            window.scrollTo({ top: y, behavior: 'smooth' });
                                                                            history.pushState(null, '', `#${heading.id}`);
                                                                        }
                                                                    }}
                                                                    className={`text-xs !m-0 block cursor-pointer hover:underline
            ${heading.tag === 'H2' ? 'text-black' : ''} 
            ${heading.tag === 'H3' ? 'text-[#02345D]' : ''} 
            ${heading.tag === 'H4' ? 'text-[#9100AA]' : ''} 
            ${activeHeading === heading.id ? 'font-bold' : 'font-normal'}`}
                                                                >
                                                                    {heading.text}
                                                                </p>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            ));
                                        })()}
                                    </div>

                                </div>
                                <div className="p-4 md:p-0 xl:p-0 w-full min-w-0 pt-0 xl:pt-4">
                                    <h1 className="text-3xl my-5 font-bold leading-8 md:leading-normal">{blog?.title}</h1>
                                    <div className='flex md:hidden gap-0 md:gap-0 justify-between items-center md:text-sm text-[12px]'>
                                        <div className='flex flex-col gap-4 md:flex-row justify-between items-start w-full'>
                                            <div className='text-[#4479CE] flex items-center gap-1'>
                                                <CalendarTodayIcon fontSize='small' className='text-[#4479CE]' />
                                                {dayjs(blog?.updatedAt).format('ddd, D MMM, YYYY')}
                                            </div>
                                            {/* <div className='text-[#41DD3E] flex items-center gap-1 '>
                                                <AccessTimeIcon fontSize='small' className='text-secondary-50' />
                                                {blog?.readTime + " min"}
                                            </div> */}
                                        </div>
                                        <div className='flex flex-col gap-4 md:flex-row justify-between w-full items-end'>
                                            {/* <div className='text-[#6941C6] flex items-center gap-1 cursor-pointer' >
                                                <DescriptionIcon fontSize='small' className='text-secondary-50' />
                                                <span className='cursor-default'>Written by: </span ><span className='hover:underline text-[#6941C6]' onClick={() => router.push(`/writer-page/${blog?.overviewWriter?.slug}`)}>{blog?.userName.split(' ')[0]}</span>
                                            </div> */}
                                            <div className='text-[#4479CE] flex items-center gap-1 '>
                                                <AccessTimeIcon fontSize='small' className='text-[#4479CE]' />
                                                {blog?.readTime + " min"}
                                            </div>
                                        </div>
                                    </div>
                                    <div className='md:flex hidden gap-5 md:gap-16 justify-start items-center md:text-sm text-[12px]'>
                                        <div className='text-[#4479CE] flex items-center gap-1'>
                                            <CalendarTodayIcon fontSize='small' className='text-[#4479CE]' />
                                            {dayjs(blog?.updatedAt).format('ddd, D MMM, YYYY')}
                                        </div>
                                        <div className='text-[#4479CE] flex items-center gap-1 '>
                                            <AccessTimeIcon fontSize='small' className='text-[#4479CE]' />
                                            {blog?.readTime + " min read"}
                                        </div>
                                        {/* <div className='text-[#6941C6] flex items-center gap-1 cursor-pointer' >
                                            <DescriptionIcon fontSize='small' className='text-secondary-50' />
                                            <span className='cursor-default'>Written by: </span ><span className='hover:underline text-[#6941C6]' onClick={() => router.push(`/writer-page/${blog?.overviewWriter?.slug}`)}>{blog?.userName.split(' ')[0]}</span>
                                        </div> */}
                                        {/* <div className='text-[#41DD3E] flex items-center gap-1'>
                                            <VisibilityIcon fontSize='small' className='text-secondary-50' />
                                            {blog?.views + "+ reads"}
                                        </div> */}
                                    </div>
                                    <div className='my-12'>
                                        <Image alt={blog?.thumbnailAlt || 'BLog Thumbnail'} src={blog?.thumbnail_url || "https://res.cloudinary.com/dydvnnl6r/image/upload/v1727241978/Blog/ohbndroceggjmofgmlzy.png"} width={800} height={500} className='object-cover w-full' priority layout="responsive" />
                                    </div>
                                    <div className="md:hidden sticky top-14 z-10 bg-white -mx-8 mb-8">
                                        <FormControl fullWidth>
                                            <Select
                                                value={activeHeading}
                                                onChange={(event) => {
                                                    // Fix: event.target.value may be number or string
                                                    const selectedId = (event.target as HTMLInputElement).value;
                                                    setActiveHeading(selectedId);
                                                    setTimeout(() => {
                                                        const element = document.getElementById(selectedId);
                                                        if (element) {
                                                            const offset = 130; // Adjust based on nav height
                                                            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                                                            window.scrollTo({
                                                                top: elementPosition - offset,
                                                                behavior: 'smooth',
                                                            });
                                                            window.location.href = `#${selectedId}`
                                                            // history.pushState(null, '', `#${selectedId}`)
                                                        }
                                                    }, 0);
                                                }}
                                                displayEmpty
                                                IconComponent={KeyboardArrowDownIcon}
                                                className="px-4"
                                                sx={{
                                                    height: '64px',
                                                    fontSize: '12px',
                                                    fontWeight: 700,
                                                    boxShadow: '0px 4px 24px 0px #4479CE40',
                                                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                                                    '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' },
                                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: 'none' },
                                                    '& .MuiSelect-select': {
                                                        whiteSpace: 'normal',
                                                        wordBreak: 'break-word',
                                                    },
                                                    '& .MuiSelect-icon': { right: '16px' },
                                                }}
                                                MenuProps={{
                                                    PaperProps: {
                                                        sx: {
                                                            maxHeight: 300,
                                                            minWidth: '0px !important',
                                                            '& .MuiMenuItem-root': {
                                                                whiteSpace: 'normal',
                                                                wordBreak: 'break-word',
                                                                fontSize: '12px',
                                                            },
                                                        },
                                                    },
                                                }}
                                            >
                                                <MenuItem value="" className="text-xs" disabled>
                                                    Table of Contents
                                                </MenuItem>
                                                {/* Group headings by H2, each group starts with H2 and includes following H3/H4 until next H2 */}
                                                {headings
                                                    .filter((heading) => heading.tag !== 'H5' && heading.tag !== 'H6')
                                                    .reduce<JSX.Element[]>((acc, heading, idx, arr) => {
                                                        // Find if this heading is the start of a new group (H2)
                                                        const isFirst = idx === 0 || arr[idx - 1].tag === 'H2' && heading.tag !== 'H2';
                                                        // Find if this heading is H2 (start of group)
                                                        const isH2 = heading.tag === 'H2';
                                                        // Find if this heading is the first in its group (H2 or first after H2)
                                                        let gapClass = '';
                                                        if (isH2) {
                                                            gapClass = 'py-4';
                                                        } else if (!isH2 && idx !== 0 && arr[idx - 1].tag !== 'H2') {
                                                            gapClass = 'py-1.5';
                                                        }
                                                        acc.push(
                                                            <MenuItem
                                                                key={heading.id}
                                                                value={heading.id}
                                                                disableGutters
                                                                className={`relative !pl-3 !pr-2 min-h-0 text-xs ${gapClass} ${heading.isFirstInGroup ? 'pt-2' : heading.isLastInGroup ? 'pb-2' : ''}`}
                                                            >
                                                                <span
                                                                    className={`truncate block w-full ml-2
                                                                        ${heading.tag === 'H2' ? 'text-black' : ''}
                                                                        ${heading.tag === 'H3' ? 'text-[#02345D]' : ''}
                                                                        ${heading.tag === 'H4' ? 'text-[#9100AA]' : ''}
                                                                        ${activeHeading === heading.id ? 'font-bold' : 'font-normal'}
                                                                    `}
                                                                >
                                                                    {heading.text}
                                                                </span>
                                                            </MenuItem>
                                                        );
                                                        return acc;
                                                    }, [])
                                                }
                                            </Select>
                                        </FormControl>
                                    </div>

                                    {contentWithIds &&
                                        <div
                                            className="blog-content"
                                            dangerouslySetInnerHTML={{ __html: contentWithIds }}
                                        />
                                    }
                                    <div className='border-l-4 border-[#4479CE] p-6 mt-12 w-full flex flex-col  gap-4  rounded-xl' style={{ boxShadow: '0px 4px 32px 0px rgba(68, 115, 206, 0.12)' }}>
                                        <div className='mb-4'>
                                            <p className='text-xs md:text-sm font-semibold text-justify'>
                                                {blog?.summary}
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {blog?.tag?.map((tag: any, tagIndex: number) => {
                                                    const colors = [
                                                        '#91450f', // Deep Orange - High Contrast
                                                        '#2E7D32', // Dark Green - High Contrast
                                                        '#0D47A1', // Dark Blue - High Contrast
                                                        '#6A1B9A', // Dark Purple - High Contrast
                                                        '#FBC02D', // Yellow - High Contrast
                                                        '#0288D1', // Cyan - High Contrast
                                                        '#E65100', // Amber - High Contrast
                                                        '#33691E', // Olive Green - High Contrast
                                                    ];
                                                    const color = colors[tagIndex % colors.length];
                                                    return (
                                                        <a href={`/blog?filter=true&tag_id=${encodeTagName(tag.tag)}`} >
                                                            <span
                                                                key={tag._id}
                                                                className="px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold border cursor-pointer"
                                                                style={{
                                                                    borderColor: color,
                                                                    color: color,
                                                                    backgroundColor: "#fff",
                                                                }}
                                                            >
                                                                {tag.tag}
                                                            </span>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                        <div className='flex items-start  gap-4'>
                                            <Image src={blog?.overviewWriter.userProfilePic} alt={blog?.overviewWriter.name} width={40} height={40} className='rounded-full border w-10 h-10  object-contain p-1' />
                                            <div className='flex items-start flex-col gap-1'>
                                                <div className='md:text-sm text-xs'>Written by:</div>
                                                <a
                                                    className='hover:underline text-[#4479CE] md:text-sm text-xs cursor-pointer'
                                                    href={`/writer-page/${blog?.overviewWriter?.slug}`}
                                                >
                                                    {blog?.overviewWriter?.name?.split(' ')[0]}
                                                </a>
                                            </div>
                                        </div>
                                        <div className='flex items-start flex-col gap-1'>
                                            {/* <div className='md:text-sm text-xs'>Date:</div>
                                            <div className='md:text-sm text-xs text-[#6941C6]'>{dayjs(blog?.updatedAt).format('DD/MM/YYYY')}</div> */}
                                            <div className='text-xs md:text-sm text-[#667085]'>{blog?.overviewWriter?.overviewDescription}</div>
                                        </div>
                                    </div>
                                    <div className='lg:hidden py-6 flex flex-col gap-4'>
                                        <div className="p-4 md:px-16 border border-[#E6E6E6] rounded-md">
                                            <p className='font-bold'>Book a live counselling session, For <span className='text-gradient'>Free !</span></p>
                                            <Box component="form" onSubmit={handleContactFormSubmit} sx={{ mt: 1 }}>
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
                                                            value={formData.name}
                                                            onChange={handleFormChange}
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
                                                            value={formData.email}
                                                            onChange={handleFormChange}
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
                                                                value={formData.countryCode}
                                                                name="countryCode"
                                                                onChange={handleCountryCodeChange}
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
                                                            value={formData.mobile}
                                                            onChange={handleFormChange}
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
                                                        <button
                                                            type="submit"
                                                            className="bg-custom-effect hover:scale-105 transition-custom py-3 text-xs px-5 w-60 rounded-lg text-white my-2 font-bold"
                                                            disabled={isContactLoading}
                                                        >
                                                            {isContactLoading ? 'Booking...' : 'Continue Booking'}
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
                                        <div className="border bg-white rounded-lg">
                                            <div className='p-3 w-full border-b'>
                                                <span className="font-bold">Recent  <span className='text-gradient'>Blogs</span></span>
                                            </div>
                                            <div className="flex flex-col gap-4 px-4 py-6 text-xs">
                                                {[...(fetchedBlog?.data || [])]
                                                    .filter((tool: any) => tool?.slug_url !== blogId)
                                                    .sort(
                                                        (a: any, b: any) =>
                                                            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                                                    )
                                                    .slice(0, 5)
                                                    .map((tool: any, index: number) => (
                                                        <a href={`/blog/${tool?.slug_url}`} key={index}>
                                                            {tool?.title}
                                                        </a>
                                                    ))}
                                            </div>
                                        </div>
                                        <BlogTagsSection />
                                        <div className="border bg-white rounded-lg">
                                            <div className='p-3 w-full border-b'>
                                                <span className="font-bold">Our <span className='text-gradient'>Tools</span></span>
                                            </div>
                                            <div className="flex flex-col px-2">
                                                {toolsToShow.map((tool, index) => (
                                                    <div key={index} className='flex items-center justify-between py-4 border-b cursor-pointer' onClick={() => router.push(tool.url)}>
                                                        <p className="text-sm hover:underline cursor-pointer" >{tool.name}</p>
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
                                            <Box component="form" onSubmit={handleContactFormSubmit} sx={{ mt: 1 }}>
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
                                                            value={formData.name}
                                                            onChange={handleFormChange}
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
                                                            value={formData.email}
                                                            onChange={handleFormChange}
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
                                                                value={formData.countryCode}
                                                                name="countryCode"
                                                                onChange={handleCountryCodeChange}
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
                                                            value={formData.mobile}
                                                            onChange={handleFormChange}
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
                                                        <button
                                                            type="submit"
                                                            className="bg-custom-effect hover:scale-105 transition-custom py-3 text-xs px-5 w-60 rounded-lg text-white my-2 font-bold"
                                                            disabled={isContactLoading}
                                                        >
                                                            {isContactLoading ? 'Booking...' : 'Continue Booking'}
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
                                        <span className="font-bold">Recent  <span className='text-gradient'>Blogs</span></span>
                                    </div>
                                    <div className="flex flex-col gap-4 px-4 py-6 text-xs">
                                        {[...(fetchedBlog?.data || [])]
                                            .filter((tool: any) => tool?.slug_url !== blogId)
                                            .sort(
                                                (a: any, b: any) =>
                                                    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                                            )
                                            .slice(0, 5)
                                            .map((tool: any, index: number) => (
                                                <a href={`/blog/${tool?.slug_url}`} key={index}>
                                                    {tool?.title}
                                                </a>
                                            ))}
                                    </div>
                                </div>
                                <BlogTagsSection />
                                <div className="border bg-white rounded-lg mt-3">
                                    <div className='p-3 w-full border-b'>
                                        <span className="font-bold">Our <span className='text-gradient'>Tools</span></span>
                                    </div>
                                    <div className="flex flex-col px-2">
                                        {toolsToShow.map((tool, index) => (
                                            <div key={index} className='flex items-center justify-between py-4 border-b cursor-pointer' onClick={() => router.push(tool.url)}>
                                                <p className="text-sm hover:underline cursor-pointer" >{tool.name}</p>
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
                    {/* <div className='mt-28'>
                        <RelatedBlog blogTopic={blog?.topic} />
                        <RecentBlog selectedChips={[]} setSelectedChips={() => null} />
                    </div> */}
                </div>
                <Footer />
            </Nav >
        </>
    );
}

export default ViewBlog; 