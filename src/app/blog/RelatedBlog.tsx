import { Chip, ChipProps } from '@mui/material';
import React, { useState } from 'react';
import { recentBlogs } from './constant';
import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';

const RelatedBlog = () => {
    const colors: Array<ChipProps['color']> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

   

    const paginatedBlogs = recentBlogs.slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);

  return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px] flex flex-col gap-6'>
    <h2 className='text-2xl font-semibold text-[#1A1A1A]'>Related Blogs</h2>

    <div className='grid grid-cols-3 gap-10 pb-8 '>
                    {paginatedBlogs.map((blog, index) => (
                        <div key={index} className="p-4 space-y-3 border rounded-lg h-[444px] w-[384px] cursor-pointer shadow-2xl" >
                            <Image src={blog.image} width={384} height={240} alt={blog.title} className='object-cover w-[384px] h-[240px]' />
                            <p className="text-sm font-semibold text-[#6941C6]">{blog.author} • {blog.date}</p>
                            <div className='flex justify-between items-center'>
                                <h3 className="text-2xl font-semibold text-[#3A3A3A]">{blog.title}</h3>
                                <CallMadeIcon />
                            </div>
                            <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.description}</p>
                            <div>
                                <div className='w-full overflow-scroll scroll-hide flex gap-2 cursor-default'>
                                    {blog.tags.map((tag, tagIndex) => (
                                        <Chip key={tagIndex} label={tag} color={colors[tagIndex % colors.length]} variant="outlined" className="mr-1 text-xs !h-6" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
    </div>
  )
}

export default RelatedBlog
