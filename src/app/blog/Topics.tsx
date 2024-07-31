'use client'
import React, { useState } from 'react';
import { studyAbroadTopics } from './constant';
import { Chip } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

export default function Topics({ setSelectedChips, selectedChips }) {
    const colors = ['primary', 'secondary', 'error', 'info', 'success', 'warning'];

    const handleChipClick = (tag: string, color: string) => {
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
                        {studyAbroadTopics.map((tag, tagIndex) => {
                            const color = colors[tagIndex % colors.length];
                            const isSelected = selectedChips.some((item) => item.tag === tag);

                            return (
                                <Chip
                                    key={tagIndex}
                                    label={
                                        <div className={`flex items-center justify-between text-center`}>
                                            <span className='w-[220px] overflow-hidden text-ellipsis whitespace-nowrap '>{tag}</span>
                                            {isSelected && <CheckIcon className="ml-1" />}
                                        </div>
                                    }
                                    color={color}
                                    variant="outlined"
                                    className="mr-1 text-xs"
                                    onClick={() => handleChipClick(tag, color)}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
