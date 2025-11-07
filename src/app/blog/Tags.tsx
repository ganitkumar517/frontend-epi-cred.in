'use client'
import React, { useState } from 'react';
import { Chip } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useGetAllTagQuery } from '@/store/api/blogApi';

interface ISelectedChips {
    id: string,
    color: string,
    name: string
}

export default function Tags({ selectedChips, setSelectedChips }: { selectedChips: ISelectedChips[], setSelectedChips: any }) {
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

    const [showAll, setShowAll] = useState(false);

    const handleChipClick = (id: string, color: string, name: string) => {
        setSelectedChips((prev: any[]) => {
            return { id, color, name };
        });
    };

    const displayedTags =
        blogTags?.data && !showAll
            ? blogTags.data.slice(0, 12)
            : blogTags?.data || [];

    return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px]'>
                <div className='flex items-center justify-between py-9'>
                    <h2 className='font-bold text-3xl'>Tags to Explore</h2>
                </div>
                <div>
                    <div className='grid-cols-4 grid gap-2 md:gap-6'>
                        {displayedTags.map((tag: { tag: string, _id: string }, tagIndex: number) => {
                            const color = colors[tagIndex % colors.length];
                            const isSelected = selectedChips.some((selectedTag) => selectedTag.id === tag._id);

                            return (
                                <Chip
                                    key={tagIndex}
                                    label={
                                        <div className="flex items-center justify-between text-center">
                                            <span className='w-[220px] overflow-hidden text-ellipsis whitespace-nowrap'>
                                                {tag.tag}
                                            </span>
                                            {isSelected && <CheckIcon className="ml-1" />}
                                        </div>
                                    }
                                    style={{
                                        border: `1px solid ${color}`,
                                        color: color,
                                    }}
                                    variant="outlined"
                                    className="mr-1 text-xs"
                                    onClick={() => handleChipClick(tag._id, color, tag.tag)}
                                />
                            );
                        })}
                    </div>
                    <div className='flex justify-end items-center my-6'>
                        {blogTags?.data?.length > 12 && (
                            <button
                                type="button"
                                onClick={() => setShowAll((prev) => !prev)}
                                className="text-blue-600 underline md:text-sm text-xs font-medium focus:outline-none"
                            >
                                {showAll ? "See Less" : "See More"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
