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


    const colors: Array<Exclude<ChipProps['color'], undefined>> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const handleChipClick = (id: string, color: Exclude<ChipProps['color'], undefined>, name: string) => {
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
                    <div className='grid-cols-4 grid gap-6'>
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
                                    color={color}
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
