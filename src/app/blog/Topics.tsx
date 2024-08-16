'use client'
import React, { useEffect, useState } from 'react';
import { Chip, ChipProps } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useGetAllTopicQuery } from '../store/Api';

export default function Topics({ setSelectedChips, selectedChips }: any) {

    const { data: studyAbroadTopics, isLoading } = useGetAllTopicQuery(null);


    const colors: Array<Exclude<ChipProps['color'], undefined>> = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];
    const handleChipClick = (tag: string, color: Exclude<ChipProps['color'], undefined>) => {
        setSelectedChips((prev: any[]) => {
            const exists = prev.some((item) => item.tag === tag);
            if (exists) {
                return prev.filter((item) => item.tag !== tag);
            } else {
                return [...prev, { tag, color }];
            }
        });
    };

    return (
        <div className='flex justify-center items-center'>
            <div className='w-[1216px]'>
                <h2 className='font-bold text-3xl py-9'>Topics to Explore</h2>
                <div>
                    <div className='grid-cols-4 grid gap-6'>
                        {studyAbroadTopics?.data?.map((tag: { topic: string }, tagIndex: number) => {
                            const color = colors[tagIndex % colors.length];
                            const isSelected = selectedChips.some(({ tag: selectedTag }: any) => selectedTag === tag.topic);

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
                                    onClick={() => handleChipClick(tag.topic, color)}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
