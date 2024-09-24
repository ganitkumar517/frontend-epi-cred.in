'use client'
import React from 'react';
import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import { Chip, Stack, ChipProps } from '@mui/material';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/utils/formatDate';
import { useGetAllBlogQuery } from '@/store/api/blogApi';

type blog = {
    _id: any
    title: string,
    thumbnail_url: string,
    userName: string,
    summary: string,
    createdAt: any,
    topic: any
};

const recentBlogs = {
    data: [
        {
            _id: '1',
            title: 'Understanding JavaScript Closures',
            thumbnail_url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1727170689/Blog/ttozwhzogbftpfdwq4qs.webp',
            userName: 'John Doe',
            summary: 'A deep dive into one of the most powerful and misunderstood features of JavaScript.',
            createdAt: '2023-09-15T12:34:56.789Z',
            topic: [
                { topic: 'JavaScript' },
                { topic: 'Web Development' },
            ],
        },
        {
            _id: '2',
            title: 'Mastering CSS Grid Layout',
            thumbnail_url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1727170689/Blog/ttozwhzogbftpfdwq4qs.webp',
            userName: 'Jane Smith',
            summary: 'Learn how to create complex web layouts easily with CSS Grid.',
            createdAt: '2023-08-22T10:12:34.567Z',
            topic: [
                { topic: 'CSS' },
                { topic: 'Frontend' },
            ],
        },
        {
            _id: '3',
            title: 'A Guide to React Hooks',
            thumbnail_url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1727170689/Blog/ttozwhzogbftpfdwq4qs.webp',
            userName: 'Alice Johnson',
            summary: 'An in-depth guide on how to use React Hooks effectively in your projects.',
            createdAt: '2023-07-18T15:45:23.123Z',
            topic: [
                { topic: 'React' },
                { topic: 'JavaScript' },
            ],
        },
        {
            _id: '4',
            title: 'Optimizing Performance in Next.js',
            thumbnail_url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1727170689/Blog/ttozwhzogbftpfdwq4qs.webp',
            userName: 'Bob Williams',
            summary: 'Tips and tricks for improving the performance of your Next.js applications.',
            createdAt: '2023-06-10T09:23:11.456Z',
            topic: [
                { topic: 'Next.js' },
                { topic: 'Performance' },
            ],
        },
        {
            _id: '5',
            title: 'Node.js Event Loop Explained',
            thumbnail_url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1727170689/Blog/ttozwhzogbftpfdwq4qs.webp',
            userName: 'Charlie Brown',
            summary: 'A comprehensive explanation of the Node.js event loop and how it works.',
            createdAt: '2023-05-02T11:11:11.789Z',
            topic: [
                { topic: 'Node.js' },
                { topic: 'Backend' },
            ],
        },
        {
            _id: '6',
            title: 'Introduction to TypeScript',
            thumbnail_url: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1727170689/Blog/ttozwhzogbftpfdwq4qs.webp',
            userName: 'Emily Davis',
            summary: 'Getting started with TypeScript, a strongly-typed superset of JavaScript.',
            createdAt: '2023-04-15T08:08:08.123Z',
            topic: [
                { topic: 'TypeScript' },
                { topic: 'JavaScript' },
            ],
        },
    ],
};

export default function RecentBlog() {
    const colors: Array<ChipProps['color']> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const router = useRouter();

    return (
        <div className='flex justify-center items-center'>
            <div className='w-full max-w-[1216px]'>
                <h2 className='text-[#1A1A1A] text-2xl font-semibold py-9 text-center md:text-left'>
                    Recent blog posts
                </h2>
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-x-4">
                    {/* Left side large blogs */}
                    <div className="flex flex-col gap-6 w-full lg:w-[50%]">
                        {recentBlogs?.data?.slice(0, 2).map((blog: blog, index: number) => (
                            <div
                                key={index}
                                className="p-4 space-y-3 border rounded-lg lg:h-[524px] cursor-pointer"
                                onClick={() => router.push(`/blog/${blog._id}`)}
                            >
                                <Image
                                    src={blog.thumbnail_url}
                                    width={560}
                                    height={196}
                                    alt={blog.title}
                                    className='object-cover w-full h-[300px] mb-5'
                                />
                                <p className="text-sm font-semibold text-[#6941C6]">
                                    {blog.userName} • {formatDate(blog.createdAt)}
                                </p>
                                <div className='flex justify-between items-center'>
                                    <h3 className="text-2xl font-semibold">{blog.title}</h3>
                                    <CallMadeIcon />
                                </div>
                                <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.summary}</p>
                                <div className='w-full overflow-scroll scroll-hide'>
                                    <Stack direction="row" spacing={1}>
                                        {blog.topic.map((tag: { topic: string }, tagIndex: number) => (
                                            <Chip
                                                key={tagIndex}
                                                label={tag.topic}
                                                color={colors[tagIndex % colors.length]}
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
                        {recentBlogs?.data?.slice(2, 6).map((blog: blog, index: number) => (
                            <div
                                key={index}
                                className="p-4 border rounded-lg flex flex-col lg:flex-row w-full lg:h-[250px] gap-4 cursor-pointer"
                                onClick={() => router.push(`/blog/${blog._id}`)}
                            >
                                <Image
                                    src={blog.thumbnail_url}
                                    width={200}
                                    height={200}
                                    alt={blog.title}
                                    className='object-cover w-full lg:w-[200px] h-[200px] mb-4 lg:mb-0'
                                />
                                <div className='flex-1 space-y-3'>
                                    <p className="text-sm font-semibold text-[#6941C6]">
                                        {blog.userName} • {formatDate(blog.createdAt)}
                                    </p>
                                    <h3 className="text-lg font-semibold">{blog.title}</h3>
                                    <p className="text-[#667085] h-[72px] text-ellipsis overflow-hidden">
                                        {blog.summary}
                                    </p>
                                    <div className='w-full lg:w-[248px] overflow-scroll scroll-hide'>
                                        <Stack direction="row" spacing={1}>
                                            {blog.topic.map((tag: { topic: string }, tagIndex: number) => (
                                                <Chip
                                                    key={tagIndex}
                                                    label={tag.topic}
                                                    color={colors[tagIndex % colors.length]}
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
