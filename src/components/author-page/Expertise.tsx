import React from 'react';
import { Chip } from '@mui/material';

const Expertise = ({expertise}:any) => {
    const colors = [
        { text: '#91450f', background: '#F0D8C4' }, // Deep Orange - High Contrast
        { text: '#2E7D32', background: '#C8E6C9' }, // Dark Green - High Contrast
        { text: '#0D47A1', background: '#BBDEFB' }, // Dark Blue - High Contrast
        { text: '#6A1B9A', background: '#E1BEE7' }, // Dark Purple - High Contrast
        { text: '#FBC02D', background: '#FFF9C4' }, // Yellow - High Contrast
        { text: '#0288D1', background: '#B3E5FC' }, // Cyan - High Contrast
        { text: '#E65100', background: '#FFCCBC' }, // Amber - High Contrast
        { text: '#33691E', background: '#DCEDC8' }, // Olive Green - High Contrast
    ];

    return (
        <div className='lg:px-14 sm:px-10 px-5'>
            <h1 className='font-bold text-2xl py-5'>Expertise</h1>
            <div className='bg-[#F5F6F7] p-8 rounded-3xl'>
                <div className='lg:grid-cols-4 sm:grid-cols-3 grid-cols-1 grid gap-6'>
                    {expertise.map((topic: string, tagIndex: number) => {
                        const { text, background } = colors[tagIndex % colors.length];
                        return (
                            <Chip
                                key={tagIndex}
                                label={
                                    <div className='flex items-center justify-between text-center'>
                                        <span className='w-[220px] overflow-hidden text-ellipsis whitespace-nowrap'>{topic}</span>
                                    </div>
                                }
                                style={{
                                    color: text,
                                    backgroundColor: background,
                                    fontWeight: 600,
                                }}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Expertise;
