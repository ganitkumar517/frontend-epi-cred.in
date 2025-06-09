'use client'
import React, { useEffect, useState } from 'react'
import ViewBlogMobile from './ViewBlogMobile';
import ViewBlog from './ViewBlog';

export default function Middleware() {
    // src/hooks/useIsMobile.ts

    const useIsMobile = (breakpoint: number = 768): boolean => {
        const [isMobile, setIsMobile] = useState<boolean>(false);

        useEffect(() => {
            const handleResize = () => {
                setIsMobile(window.innerWidth < breakpoint);
            };

            handleResize(); // Initial check

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }, [breakpoint]);

        return isMobile;
    };

    return (
        <div>
            {useIsMobile() ? <ViewBlogMobile /> : <ViewBlog />}
        </div>
    )
}
