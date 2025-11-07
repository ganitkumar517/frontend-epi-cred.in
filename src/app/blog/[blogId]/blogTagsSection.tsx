import React from 'react';
import Chip from '@mui/material/Chip';
import { useGetAllTagQuery } from '@/store/api/blogApi';

export default function BlogTagsSection() {
    const { data: blogTags, isLoading } = useGetAllTagQuery(null);

    const colors = [
        '#D7263D', // Red
        '#007F5F', // Green
        '#28527A', // Blue
        '#F5B700', // Yellow
        '#576CA8', // Indigo
        '#A259FF', // Purple
        '#43AA8B', // Teal
        '#2D3142', // Dark Slate
    ];

    // Always show only the first 12 popular tags
    const displayedTags = blogTags?.data ? blogTags.data.slice(0, 12) : [];

    if (isLoading) {
        return (
            <div className="border bg-white rounded-lg p-6 text-center opacity-70">
                Loading tags...
            </div>
        );
    }

    return (
        <div className="border bg-white rounded-lg mt-3">
            <div className='p-3 w-full border-b'>
                <span className="font-bold">Popular <span className='text-gradient'>Tags</span></span>
            </div>
            <div className="flex flex-col px-2 py-6">
                <div className='flex flex-wrap gap-2 gap-y-3'>
                    {displayedTags.map((tag: any, tagIndex: number) => {
                        const color = colors[tagIndex % colors.length];
                        return (
                            <a href={`/blog?filter=true&tag_id=${tag.tag.replace(/ /g, '+')}`} key={tag._id}>
                                <Chip
                                    key={tag._id}
                                    label={
                                        <div className={`flex items-center justify-between text-center`}>
                                            <span className='md:text-sm text-xs overflow-hidden text-ellipsis whitespace-nowrap '>{tag.tag}</span>
                                        </div>
                                    }
                                    style={{
                                        border: `1px solid ${color}`,
                                        color: color,
                                    }}
                                    variant="outlined"
                                    className="mr-1 text-xs"
                                />
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
