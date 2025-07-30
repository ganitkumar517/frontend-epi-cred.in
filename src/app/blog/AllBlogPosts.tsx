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
    slug_url: string,
    updatedAt: any
    overviewWriter: any

}


export default function AllBlogPosts({ selectedChips, setSelectedChips, title = "All blog posts" }: { selectedChips: ISelectedChips[], setSelectedChips: any, title: string }) {
    const { data: fetchedBlog, isLoading } = useGetAllBlogQuery(null);
    const [allBlogs, setAllBlogs] = useState<blog[]>(fetchedBlog?.data);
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

    const paginatedBlogs = [...(allBlogs || [])]
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);

    return (
        <div className='flex justify-center items-center px-4 md:px-6 lg:px-8'>
            <div className='w-full lg:w-[1216px] flex flex-col gap-6'>
                <h2 className='text-2xl font-semibold text-[#1A1A1A]'>{title}</h2>
                {selectedChips.length > 0 && (
                    <div>
                        <h4 className='font-semibold text-[#1A1A1A] mb-2'>Filter</h4>
                        <div className='flex gap-2 flex-wrap'>
                            {selectedChips.map((item, tagIndex: number) => (
                                <Chip
                                    key={tagIndex}
                                    label={item.name}
                                    style={{
                                        border: `1px solid ${item.color}`,
                                        color: item.color,
                                    }}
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
                        <div key={index} className="p-5 space-y-3 border rounded-lg lg:h-auto sm:h-[400px] md:h-[480px] lg:w-[384px] w-full cursor-pointer" onClick={() => router.push(`/blog/${blog.slug_url}`)}>
                            <Image src={blog.thumbnail_url} width={384} height={240} alt={blog.title} className='object-cover w-full lg:w-[384px]  h-[180px] md:h-[240px]' />
                            <p className="text-sm font-semibold text-[#667085]">
                                <a
                                    className="text-[#4479CE] hover:underline"
                                    href={`/writer-page/${blog.overviewWriter.slug}`}
                                    onClick={e => { e.stopPropagation(); }}

                                >
                                    {blog?.overviewWriter?.name}
                                </a> • {formatDate(blog.updatedAt)}
                            </p>
                            <div className='flex justify-between items-center'>
                                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#3A3A3A]">{blog.title.split(' ').slice(0, 8).join(' ')}{blog.title.split(' ').length > 8 ? '...' : ''}</h3>
                                <CallMadeIcon />
                            </div>
                            <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.summary}</p>
                            <div>
                                <div className='w-full overflow-scroll scroll-hide flex gap-2 cursor-default'>
                                    {blog?.topic?.map((tag: { topic: string }, tagIndex: number) => (
                                        <Chip key={tagIndex} label={tag.topic}
                                            style={{
                                                border: `1px solid ${colors[tagIndex % colors.length]}`,
                                                color: colors[tagIndex % colors.length],
                                            }}
                                            variant="outlined" className="mr-1 text-xs !h-6" />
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

