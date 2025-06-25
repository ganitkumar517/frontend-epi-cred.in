'use client'
import React from 'react';
import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import { Chip, Stack, ChipProps } from '@mui/material';
import { formatDate } from '@/utils/formatDate';
import { useGetAllBlogQuery } from '@/store/api/blogApi';

type blog = {
    _id: any
    title: string,
    thumbnail_url: string,
    userName: string,
    summary: string,
    createdAt: any,
    topic: any,
    slug_url: string,
    updatedAt: any
};


export default function RecentBlog() {
    const { data: recentBlogs, isLoading } = useGetAllBlogQuery(null);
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
    return (
        <div className='flex justify-center items-center'>
            <div className='w-full max-w-[1216px]'>
                <h2 className='text-[#1A1A1A] text-2xl font-semibold py-9 text-center md:text-left'>
                    Recent blog posts
                </h2>
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-x-4">
                    {/* Left side large blogs */}
                    <div className="flex flex-col gap-6 w-full lg:w-[50%]">
                        {[...(recentBlogs?.data || [])]
                            .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
                            .slice(0, 2)
                            .map((blog: blog, index: number) => (
                                <div
                                    key={index}
                                    className="p-4 space-y-3 border rounded-lg lg:h-[524px] cursor-pointer"
                                    onClick={() => (window.location.href = `/blog/${blog?.slug_url}`)}                            >
                                    <Image
                                        src={blog.thumbnail_url}
                                        width={560}
                                        height={196}
                                        alt={blog.title}
                                        className='object-cover w-full h-[290px]'
                                    />
                                    <p className="text-sm font-semibold text-[#6941C6]">
                                        {blog.userName} • {formatDate(blog.updatedAt)}
                                    </p>
                                    <div className='flex justify-between items-center'>
                                        <div className="text-2xl font-semibold">{blog.title.split(' ').slice(0, 10).join(' ')}{blog.title.split(' ').length > 10 ? '...' : ''}</div>
                                        <CallMadeIcon />
                                    </div>
                                    <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.summary}</p>
                                    <div className='w-full overflow-scroll scroll-hide'>
                                        <Stack direction="row" spacing={1}>
                                            {blog.topic.map((tag: { topic: string }, tagIndex: number) => (
                                                <Chip
                                                    key={tagIndex}
                                                    label={tag.topic}
                                                    style={{
                                                        border: `1px solid ${colors[tagIndex % colors.length]}`,
                                                        color: colors[tagIndex % colors.length],
                                                    }}
                                                    variant="outlined"
                                                    className="mr-1 text-xs !h-6"
                                                />
                                            ))}
                                        </Stack>
                                    </div>
                                </div>
                            ))}
                    </div>
                    {/* Right side smaller blogs */}
                    <div className="flex flex-col gap-6 w-full lg:w-[50%]">
                        {[...(recentBlogs?.data || [])]
                            .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
                            .slice(2, 6)
                            .map((blog: blog, index: number) => (
                                <div
                                    key={index}
                                    className="p-4 border rounded-lg flex flex-col lg:flex-row w-full lg:h-[250px] gap-4 cursor-pointer"
                                    onClick={() => (window.location.href = `/blog/${blog?.slug_url}`)}
                                >
                                    <Image
                                        src={blog.thumbnail_url}
                                        width={200}
                                        height={200}
                                        alt={blog.title}
                                        className='object-cover w-full lg:w-[200px] h-[200px] mb-4 lg:mb-0'
                                    />
                                    <div className='flex-1 space-y-3 max-w-[350px]'>
                                        <p className="text-sm font-semibold text-[#6941C6]">
                                            {blog.userName} • {formatDate(blog.updatedAt)}
                                        </p>
                                        <h3 className="text-lg font-semibold">{blog.title}</h3>
                                        <p className="text-[#667085] h-[72px] text-ellipsis overflow-hidden">
                                            {blog.summary}
                                        </p>
                                        <div className='w-full lg:w-[248px] xl:w-full overflow-scroll scroll-hide'>
                                            <Stack direction="row" spacing={1}>
                                                {blog.topic.map((tag: { topic: string }, tagIndex: number) => (
                                                    <Chip
                                                        key={tagIndex}
                                                        label={tag.topic}
                                                        style={{
                                                            border: `1px solid ${colors[tagIndex % colors.length]}`,
                                                            color: colors[tagIndex % colors.length],
                                                        }}
                                                        variant="outlined"
                                                        className="mr-1 text-xs h-6"
                                                    />
                                                ))}
                                            </Stack>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
