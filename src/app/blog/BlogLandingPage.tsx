'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Banner from '@/components/common/Banner'
import NavBreadcrumbs from './NavBreadCrumbs'
import Topics from './Topics'
import Tags from './Tags'
import AllBlogPosts from './AllBlogPosts'
import WantToWrite from './WantToWrite'
import { useGetAllBlogQuery } from '@/store/api/blogApi'

interface ISelectedChips {
    id: string,
    color: string,
    name: string
}

export default function BlogHomePage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const filter = searchParams.get("filter");
    const tagId = searchParams.get("tag_id");

    const isFiltered = filter === "true" && tagId;
    const { data: allBlogs, isLoading: allBlogsLoading } = useGetAllBlogQuery(null);
    const [selectedChips, setSelectedChips] = useState<ISelectedChips[]>([]);
    const [selectedTags, setSelectedTags] = useState<ISelectedChips[]>([]);

    // Utility: transform tag_id string with + (e.g., Loan+Disbursement) to display name (Loan Disbursement)
    function decodeTagId(tagId: string) {
        return tagId.replace(/\+/g, " ");
    }
    // Utility: transform tag name with spaces to url param (e.g., "Loan Disbursement" => "Loan+Disbursement")
    function encodeTagName(tagName: string) {
        return tagName.replace(/ /g, '+');
    }

    // ✅ Auto-select tag on page load from URL; tagId can have "+"
    useEffect(() => {
        if (tagId) {
            setSelectedTags([
                {
                    id: tagId.toLowerCase(),
                    name: decodeTagId(tagId),
                    color: "#7F56D9"
                }
            ]);
        } else {
            setSelectedTags([]);
        }
    }, [tagId]);

    // ✅ Handle selecting or clearing tag
    const handleTagSelect = (tag: ISelectedChips | undefined) => {
        // ✅ If user clears → return to /blog without filters
        if (!tag) {
            router.push('/blog');
            return;
        }

        // tag_id should be in the form: Loan+Disbursement (spaces replaced with +)
        const cleanTagId = encodeTagName(tag.name);

        router.push(`/blog?filter=true&tag_id=${cleanTagId}`);
    };

    // Filter blogs by tag if isFiltered
    const filteredBlogs = useMemo(() => {
        if (!isFiltered || !allBlogs?.data) return allBlogs;
        const targetTag = decodeTagId(tagId as string).toLowerCase();

        // Filter blogs such that any tag in blog.tag[] matches targetTag
        const filteredData = allBlogs.data.filter((blog: any) => {
            if (!Array.isArray(blog.tag)) return false;
            return blog.tag.some(
                (t: any) => (t && typeof t.tag === "string" && t.tag.toLowerCase() === targetTag)
            );
        });

        return {
            ...allBlogs,
            data: filteredData,
        };
    }, [isFiltered, tagId, allBlogs]);

    return (
        <div className='flex flex-col lg:gap-20 gap-6'>
            {/* Banner Section */}
            <div>
                <Banner
                    title={<>EpiCred Blogs</>}
                    description={<>Smart Financing Solutions for Students. Learn, Grow, and Achieve Without Financial Barriers.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/image/zfc6vkhnsln7t5dkhr94.svg"
                />

                {/* Breadcrumb */}
                <div className='p-4 md:p-9'>
                    <NavBreadcrumbs blogName='' />
                </div>

                {/* ✅ Hide Subscribe Section when filtered */}
                {!isFiltered && (
                    <div className='flex flex-col gap-6 items-center text-center px-4'>
                        <p className='text-[#7F56D9] text-lg md:text-xl'>Our blog</p>
                        <h2 className='text-[#101828] text-2xl md:text-3xl lg:text-4xl'>
                            Make your study abroad dream real.
                        </h2>
                        <p className='text-[#667085] text-base md:text-lg lg:text-xl max-w-full md:max-w-[700px]'>
                            Subscribe to learn about abroad study options, educational loans, new products, solutions, and updates.
                        </p>

                        <div className='flex flex-col md:flex-row gap-4'>
                            <input
                                type='email'
                                placeholder='Enter your Email'
                                className='border rounded-lg py-2 px-4 w-full md:w-80 outline-none'
                            />
                            <button className='py-2 px-5 bg-[#7F56D9] text-white rounded-lg'>
                                Subscribe
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* ✅ Hide Topics in filtered mode */}
            {!isFiltered && (
                <div className='px-4 md:px-16'>
                    <Topics selectedChips={selectedChips} setSelectedChips={setSelectedChips} />
                </div>
            )}

            {/* ✅ Filtered mode UI */}
            {isFiltered && (
                <div className='px-4 md:px-16 lg:-mt-20'>
                    <h3 className='text-lg md:text-xl font-semibold mb-3 xl:pl-12'>
                        Showing results for:
                        {/* tagId may have +; decode for display */}
                        <span className='text-[#7F56D9]'> #{tagId ? decodeTagId(tagId) : ''} </span>
                    </h3>

                    <Tags
                        selectedChips={selectedTags}
                        setSelectedChips={(chips: any) => {
                            const latest = chips();
                            handleTagSelect(latest);
                        }}
                    />
                </div>
            )}

            {/* ✅ All Blog Posts */}
            <div className='px-4 md:px-16'>
                <AllBlogPosts
                    selectedChips={isFiltered ? selectedTags : selectedChips}
                    isFiltered={isFiltered}
                    allBlogs={filteredBlogs}
                    isLoading={allBlogsLoading}
                    setSelectedChips={
                        isFiltered
                            ? (chips: ISelectedChips[]) => handleTagSelect(chips[0])
                            : setSelectedChips
                    }
                    title="All blog posts"
                />
            </div>

            <WantToWrite />
        </div>
    )
}
