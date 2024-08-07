import React from 'react';
import { recentBlogs } from './constant';
import Image from 'next/image';
import CallMadeIcon from '@mui/icons-material/CallMade';
import { Chip, Stack, ChipProps } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function RecentBlog() {
    const colors: Array<ChipProps['color']> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const router = useRouter();
    
    return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px]'>
                <h2 className='text-[#1A1A1A] text-2xl font-semibold py-9'>Recent blog posts</h2>
                <div className="flex gap-x-4">
                    <div className="flex flex-col gap-8">
                        {recentBlogs.slice(0, 2).map((blog, index) => (
                            <div key={index} className="p-4 space-y-3 border rounded-lg h-[432px] w-[592px] cursor-pointer" onClick={() => router.push(`/blog?blogId=${blog.title}`)}>
                                <Image src={blog.image} width={196} height={560} alt={blog.title} className='object-cover w-[560px] mb-5' />
                                <p className="text-sm font-semibold text-[#6941C6]">{blog.author} • {blog.date}</p>
                                <div className='flex justify-between items-center'>
                                    <h3 className="text-2xl font-semibold">{blog.title}</h3>
                                    <CallMadeIcon />
                                </div>
                                <p className="text-[#667085] h-12 text-ellipsis overflow-hidden">{blog.description}</p>
                                <div>
                                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: '8px' }}>
                                        {blog.tags.map((tag, tagIndex) => (
                                            <Chip
                                                key={tagIndex}
                                                label={tag}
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
                    <div className="flex flex-col gap-8">
                        {recentBlogs.slice(2, 6).map((blog, index) => (
                            <div key={index} className="p-4 border rounded-lg flex w-[592px] h-[200px] gap-4 cursor-pointer" onClick={() => router.push(`/blog?blogId=${blog.title}`)}>
                                <Image src={blog.image} width={320} height={200} alt={blog.title} className='object-cover w-[300px]' />
                                <div className='flex-1 space-y-2'>
                                    <p className="text-sm font-semibold text-[#6941C6]">{blog.author} • {blog.date}</p>
                                    <h3 className="text-lg font-semibold">{blog.title}</h3>
                                    <p className="text-[#667085] h-[72px] text-ellipsis overflow-hidden">{blog.description}</p>
                                    <div className='w-[248px] overflow-scroll scroll-hide'>
                                        <Stack direction="row" spacing={1}>
                                            {blog.tags.map((tag, tagIndex) => (
                                                <Chip
                                                    key={tagIndex}
                                                    label={tag}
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
