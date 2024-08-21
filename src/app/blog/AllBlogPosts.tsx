import { Chip, Stack, Pagination, ChipProps } from '@mui/material';
import React, { useState } from 'react';

import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useRouter } from 'next/navigation';
import { useGetAllBlogQuery } from '../store/Api';
import { formatDate } from '@/utils/formatDate';

type blog = {
    _id: any
    title: string,
    thumbnail_url: string,
    userName: string,
    summary: string,
    createdAt: any,
    topic: any

}

export default function AllBlogPosts({ selectedChips, setSelectedChips }: any) {
    const { data: allBlogs, isLoading } = useGetAllBlogQuery(null);
    // Type the colors array to match the ChipProps color prop type
    const colors: Array<ChipProps['color']> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const router = useRouter();
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

    const handleDelete = (chipToDelete: string) => {
        setSelectedChips((chips: any[]) => chips.filter((chip: any) => chip.tag !== chipToDelete));
    };

    const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
        if (value <= 0 || value > Math.ceil(allBlogs?.data?.length / blogsPerPage)) {
            return;
        }
        setCurrentPage(value);
    };

    const paginatedBlogs = allBlogs?.data?.slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);

    return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px] flex flex-col gap-6'>
                <h2 className='text-2xl font-semibold text-[#1A1A1A]'>All blog posts</h2>
                {selectedChips.length > 0 && (
                    <div>
                        <h4 className='font-semibold text-[#1A1A1A] mb-2'>Filter</h4>
                        <div className='flex gap-2 flex-wrap'>
                            {selectedChips.map((item: any, tagIndex: number) => (
                                <Chip
                                    key={tagIndex}
                                    label={item.tag}
                                    color={item.color}
                                    variant="outlined"
                                    className="mr-1 text-xs"
                                    onDelete={() => handleDelete(item.tag)}
                                />
                            ))}
                        </div>
                    </div>
                )}
                <div className='grid grid-cols-3 gap-10 pb-10'>
                    {paginatedBlogs?.map((blog: blog, index: number) => (
                        <div key={index} className="p-5 space-y-3 border  rounded-lg h-[480px] w-[384px] cursor-pointer" onClick={() => router.push(`/blog/${blog._id}`)}>
                            <Image src={blog.thumbnail_url} width={384} height={240} alt={blog.title} className='object-cover w-[384px] h-[240px]' />
                            <p className="text-sm font-semibold text-[#6941C6]">{blog.userName} • {formatDate(blog.createdAt)}</p>
                            <div className='flex justify-between items-center'>
                                <h3 className="text-2xl font-semibold text-[#3A3A3A]">{blog.title}</h3>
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
                        count={Math.ceil(allBlogs?.data?.length / blogsPerPage)}
                        page={currentPage}
                        onChange={handleChangePage}
                        color="primary"
                        shape="rounded"
                    />
                    <button disabled={currentPage === Math.ceil(allBlogs?.data?.length / blogsPerPage)} onClick={(e) => handleChangePage(e as any, currentPage + 1)} className={`flex items-center gap-2 text-[#667085] ${currentPage === Math.ceil(allBlogs?.data?.length / blogsPerPage) ? "cursor-not-allowed" : ""}`}>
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
