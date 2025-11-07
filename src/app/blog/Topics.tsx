'use client'
import React, { useEffect, useState } from 'react';
import { Chip, ChipProps } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useGetAllTopicQuery } from '@/store/api/blogApi';

interface ISelectedChips {
    id: string,
    color: string,
    name: string
}

export default function Topics({ selectedChips, setSelectedChips }: { selectedChips: ISelectedChips[], setSelectedChips: any }) {

    const { data: studyAbroadTopics, isLoading } = useGetAllTopicQuery(null);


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
    const handleChipClick = (id: string, color: string, name: string) => {
        setSelectedChips((prev: any[]) => {
            const exists = prev.some((item) => item.id === id);
            if (exists) {
                return prev.filter((item) => item.id !== id);
            } else {
                return [...prev, { id, color, name }];
            }
        });
    };

    return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px]'>
                <h2 className='font-bold text-3xl py-9'>Topics to Explore</h2>
                <div>
                    <div className='grid-cols-4 grid gap-2 md:gap-6'>
                        {studyAbroadTopics?.data?.map((tag: { topic: string, _id: string, }, tagIndex: number) => {
                            const color = colors[tagIndex % colors.length];
                            const isSelected = selectedChips.some((selectedTag) => selectedTag.id === tag._id);

                            return (
                                <Chip
                                    key={tagIndex}
                                    label={
                                        <div className={`flex items-center justify-between text-center`}>
                                            <span className='w-[220px] overflow-hidden text-ellipsis whitespace-nowrap '>{tag.topic}</span>
                                            {isSelected && <CheckIcon className="ml-1" />}
                                        </div>
                                    }
                                    style={{
                                        border: `1px solid ${color}`,
                                        color: color,
                                    }}
                                    variant="outlined"
                                    className="mr-1 text-xs"
                                    onClick={() => handleChipClick(tag._id, color, tag.topic)}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
