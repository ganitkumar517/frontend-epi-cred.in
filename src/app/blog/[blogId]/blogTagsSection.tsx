import React from 'react';
import Chip from '@mui/material/Chip';
import { useGetAllTagQuery } from '@/store/api/blogApi';
import { useRouter, useSearchParams } from 'next/navigation';
import CheckIcon from '@mui/icons-material/Check';

export default function BlogTagsSection() {
    const { data: blogTags, isLoading } = useGetAllTagQuery(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const tagId = searchParams.get("tag_id");

    // Avoids the type error: 'string | null' is not assignable to parameter of type 'string'
    function decodeTagId(tagId: string | null) {
        return tagId ? tagId.replace(/\+/g, " ") : "";
    }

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

    // On chip click, immediately redirect to /blogs?filter=true&tag_id={tag.tag}
    const handleChipClick = (tagName: string) => {
        router.push(`/blog?filter=true&tag_id=${encodeURIComponent(tagName)}`);
    };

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
                <div className='flex flex-wrap gap-2 gap-y-4'>
                    {displayedTags.map((tag: any, tagIndex: number) => {
                        const color = colors[tagIndex % colors.length];
                        // Tag is considered selected if tagId (from URL) decodes to tag.tag, case-insensitive and with spaces
                        const isSelected = decodeTagId(tagId).toLowerCase() === tag.topic.toLowerCase();
                        console.log(isSelected, tag)
                        return (
                            <Chip
                                key={tag._id}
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
                                onClick={() => handleChipClick(tag.tag)}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
