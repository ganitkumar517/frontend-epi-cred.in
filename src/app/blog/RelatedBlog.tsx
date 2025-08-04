'use client';
import { Chip, ChipProps } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import { formatDate } from '@/utils/formatDate';
import { useGetBlogByTopicMutation } from '@/store/api/blogApi';

// Define the type for the blog object
interface Blog {
    _id: string;
    thumbnail_url: string;
    userName: string;
    createdAt: string;
    title: string;
    summary: string;
    topic: string[];
    slug_url: string;
    updatedAt: any;
    overviewWriter: any;
}

interface Topic {
    _id: string;
    topic: string;
}

const RelatedBlog = ({ blogTopic }: { blogTopic: Array<Topic> }) => {

    const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
    const [getBlogByTopic] = useGetBlogByTopicMutation();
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
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

    useEffect(() => {
        const fetchBlogs = async () => {
            const uniqueBlogs = new Map<string, Blog>();

            for (const topic of blogTopic) {
                const res = await getBlogByTopic({ topicId: topic._id });
                if (res?.data) {
                    res?.data?.data?.blogs?.forEach((blog: Blog) => {
                        uniqueBlogs.set(blog._id, blog);
                        console.log(blog._id, 'this is blog id')
                    });
                }
            }
            setRelatedBlogs(Array.from(uniqueBlogs.values()));
        };

        if (blogTopic) {
            fetchBlogs();
        }
    }, [blogTopic]);

    const paginatedBlogs = [...(relatedBlogs || [])]
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);
    console.log(paginatedBlogs, 'thisis')
    return (
        <div className='flex justify-center items-center '>
            {relatedBlogs.length > 0 &&
                <div className='w-full max-w-[1216px] flex flex-col gap-6 px-4 md:px-6'>
                    <p className='text-2xl font-semibold text-[#1A1A1A]'>Related to this</p>

                    <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 pb-8'>

                        {relatedBlogs && paginatedBlogs.map((blog) => (
                            <div
                                key={blog._id}
                                className=" space-y-3  rounded-lg h-[480px] w-full cursor-pointer "
                                onClick={() => (window.location.href = `/blog/${blog.slug_url}`)}
                            >
                                {/* Make image responsive */}
                                <Image
                                    src={blog.thumbnail_url}
                                    width={384}
                                    height={240}
                                    alt={blog.title}
                                    className='object-cover w-full h-[240px]'
                                />
                                <p className="text-sm font-semibold text-[#667085]">
                                    <a
                                        className="text-[#4479CE] hover:underline"
                                        href={`/writer-page/${blog?.overviewWriter?.slug}`}
                                        onClick={e => { e.stopPropagation(); }}

                                    >
                                        {blog?.overviewWriter?.name}
                                    </a> • {formatDate(blog.updatedAt)}
                                </p>
                                <div className='flex justify-between items-center'>
                                    <div className="text-lg md:text-xl font-semibold text-[#3A3A3A]">{blog.title.split(' ').slice(0, 10).join(' ')}{blog.title.split(' ').length > 10 ? '...' : ''}</div>
                                    <CallMadeIcon />
                                </div>
                                <p className="text-[#667085] text-sm md:text-base h-12 text-ellipsis overflow-hidden">
                                    {blog.summary}
                                </p>
                                <div>
                                    <div className='w-full overflow-scroll scroll-hide flex gap-2 cursor-default'>
                                        {blog.topic.map((tag: any, tagIndex) => (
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
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            }
        </div>
    );
};

export default RelatedBlog;
