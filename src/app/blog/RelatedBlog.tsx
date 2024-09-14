'use client';
import { Chip, ChipProps } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import { formatDate } from '@/utils/formatDate';
import { useRouter } from 'next/navigation';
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
}

interface topic {
    _id: string;
    topic: string;

}

const RelatedBlog = ({ blogTopic }: { blogTopic: Array<topic> }) => {

    const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
    const [getBlogByTopic] = useGetBlogByTopicMutation();
    const router = useRouter()
    const colors: Array<ChipProps['color']> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

    useEffect(() => {
        const fetchBlogs = async () => {
            const uniqueBlogs = new Map<string, Blog>();

            for (const topic of blogTopic) {
                console.log(`Fetching blogs for topic: ${topic._id}`);
                const res = await getBlogByTopic({ topicId: topic._id });
                console.log('API Response:', res);  // Log the API response
                if (res?.data) {
                    res?.data?.data?.blogs?.forEach((blog: Blog) => {
                        uniqueBlogs.set(blog._id, blog);
                        console.log(uniqueBlogs)
                    });
                }
            }
            setRelatedBlogs(Array.from(uniqueBlogs.values()));

        };
        if (blogTopic) {
            fetchBlogs();
        }
    }, [blogTopic, getBlogByTopic]);

    const paginatedBlogs = relatedBlogs.slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);

    return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px] flex flex-col gap-6'>
                <h2 className='text-2xl font-semibold text-[#1A1A1A]'>Related Blogs</h2>

                <div className='grid grid-cols-3 gap-10 pb-8'>

                    {relatedBlogs && paginatedBlogs.map((blog) => (
                        <div key={blog._id} className="p-4 space-y-3 border rounded-lg h-[480px] w-[384px] cursor-pointer shadow-2xl" onClick={() => router.push(`/blog/${blog._id}`)}>
                            <Image src={blog.thumbnail_url} width={384} height={240} alt={blog.title} className='object-cover w-[384px] h-[240px]' />
                            <p className="text-sm font-semibold text-[#6941C6]">{blog.userName} • {formatDate(blog.createdAt)}</p>
                            <div className='flex justify-between items-center'>
                                <h3 className="text-2xl font-semibold text-[#3A3A3A]">{blog.title}</h3>
                                <CallMadeIcon />
                            </div>
                            <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.summary}</p>
                            <div>
                                <div className='w-full overflow-scroll scroll-hide flex gap-2 cursor-default'>
                                    {blog.topic.map((tag: any, tagIndex) => (
                                        <Chip key={tagIndex} label={tag.topic} color={colors[tagIndex % colors.length]} variant="outlined" className="mr-1 text-xs !h-6" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RelatedBlog;
