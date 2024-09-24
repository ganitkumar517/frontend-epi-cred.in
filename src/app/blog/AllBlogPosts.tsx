import { Chip, Stack, Pagination, ChipProps } from '@mui/material';
import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/utils/formatDate';
import { useGetAllBlogQuery } from '@/store/api/blogApi';

interface ISelectedChips {
    id: string,
    color: string,
    name: string
}

type ChipColor = 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';


type blog = {
    _id: any
    title: string,
    thumbnail_url: string,
    userName: string,
    summary: string,
    createdAt: any,
    topic: any

}

const fetchedBlog = {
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
export default function AllBlogPosts({ selectedChips, setSelectedChips }: { selectedChips: ISelectedChips[], setSelectedChips: any }) {
    // const { data: fetchedBlog, isLoading } = useGetAllBlogQuery(null);
    const [allBlogs, setAllBlogs] = useState<blog[]>(fetchedBlog?.data);
    const colors: Array<ChipProps['color']> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const router = useRouter();
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

    const filterBlog = () => {
        if (selectedChips.length > 0) {
            const selectedIds = selectedChips.map(topic => topic.id);
            const filteredBlogs = fetchedBlog?.data.filter((blog: blog) =>
                blog.topic.some((blogTopic: { _id: string }) => selectedIds.includes(blogTopic._id))
            );
            setAllBlogs(filteredBlogs);
        } else {
            setAllBlogs(fetchedBlog?.data);
        }
    }

    useEffect(() => {
        filterBlog();
    }, [selectedChips, fetchedBlog]);

    const handleDelete = (chipToDelete: string) => {
        setSelectedChips((chips: ISelectedChips[]) => chips.filter((chip) => chip.id !== chipToDelete));
    };

    const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
        if (value <= 0 || value > Math.ceil(allBlogs?.length / blogsPerPage)) {
            return;
        }
        setCurrentPage(value);
    };

    const paginatedBlogs = allBlogs?.slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);

    return (
        <div className='flex justify-center items-center px-4 md:px-6 lg:px-8'>
            <div className='w-full lg:w-[1216px] flex flex-col gap-6'>
                <h2 className='text-2xl font-semibold text-[#1A1A1A]'>All blog posts</h2>
                {selectedChips.length > 0 && (
                    <div>
                        <h4 className='font-semibold text-[#1A1A1A] mb-2'>Filter</h4>
                        <div className='flex gap-2 flex-wrap'>
                            {selectedChips.map((item, tagIndex: number) => (
                                <Chip
                                    key={tagIndex}
                                    label={item.name}
                                    color={item.color as ChipColor}
                                    variant="outlined"
                                    className="mr-1 text-xs"
                                    onDelete={() => handleDelete(item.id)}
                                />
                            ))}
                        </div>
                    </div>
                )}
                <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-10 pb-10'>
                    {paginatedBlogs?.map((blog: blog, index: number) => (
                        <div key={index} className="p-5 space-y-3 border rounded-lg h-auto sm:h-[400px] md:h-[480px] lg:w-[384px] w-full cursor-pointer" onClick={() => router.push(`/blog/${blog._id}`)}>
                            <Image src={blog.thumbnail_url} width={384} height={240} alt={blog.title} className='object-cover w-full lg:w-[384px]  h-[180px] md:h-[240px]' />
                            <p className="text-sm font-semibold text-[#6941C6]">{blog.userName} • {formatDate(blog.createdAt)}</p>
                            <div className='flex justify-between items-center'>
                                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#3A3A3A]">{blog.title}</h3>
                                <CallMadeIcon />
                            </div>
                            <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.summary}</p>
                            <div>
                                <div className='w-full overflow-scroll scroll-hide flex gap-2 cursor-default'>
                                    {blog?.topic?.map((tag: { topic: string }, tagIndex: number) => (
                                        <Chip key={tagIndex} label={tag.topic} color={colors[tagIndex % colors.length]} variant="outlined" className="mr-1 text-xs !h-6" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='flex justify-between py-6 blog'>
                    <button disabled={currentPage === 1} onClick={(e) => handleChangePage(e as any, currentPage - 1)} className={`flex items-center gap-2 text-[#667085] ${currentPage === 1 ? "cursor-not-allowed" : ""}`}>
                        <ArrowBackIcon fontSize='small' />
                        Prev
                    </button>
                    <Pagination
                        count={Math.ceil(allBlogs?.length / blogsPerPage)}
                        page={currentPage}
                        onChange={handleChangePage}
                        color="primary"
                        shape="rounded"
                    />
                    <button disabled={currentPage === Math.ceil(allBlogs?.length / blogsPerPage)} onClick={(e) => handleChangePage(e as any, currentPage + 1)} className={`flex items-center gap-2 text-[#667085] ${currentPage === Math.ceil(allBlogs?.length / blogsPerPage) ? "cursor-not-allowed" : ""}`}>
                        Next
                        <ArrowForwardIcon fontSize='small' />
                    </button>
                </div>
            </div>
            <style>{`
            .blog .MuiPaginationItem-previousNext{
               display: none !important;
            }
            .blog .MuiButtonBase-root.MuiPaginationItem-root.Mui-selected{
             color: #7F56D9 !important;
             background-color: #F9F5FF !important;
             }
            }
            `}</style>
        </div>
    );
}

