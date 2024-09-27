'use client';

import React, { useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { validateRoutes } from '../../constants/validateRoutes';
import ComingSoon from './ComingSoon';
import { getAccessToken } from '../../utils/index'; // Adjust the path accordingly

const ValidateRoute = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const path = usePathname();
    const [authorizing, setAuthorizing] = useState(true);
    const accessToken = getAccessToken();

    // Normalize the path for matching
    const normalizedPath = path.replace(/^\//, '').replace(/\s+/g, '-').toLowerCase();

    // Check if the path matches any menu item
    const isFooterItem = validateRoutes.some(item => {
        const normalizedItem = item.replace(/\s+/g, '-').toLowerCase();
        return normalizedItem === normalizedPath;
    });


    useEffect(() => {
        try {
            // Start authorization check
            setAuthorizing(true);
            console.log(path, accessToken, path.includes('auth') && !!accessToken, "this is check ")
            // Handle dashboard and auth redirections based on the token
            if (path.includes('dashboard') && !accessToken) {
                setAuthorizing(true);
                router.push('/');
            } else if (path.includes('auth') && accessToken) {
                setAuthorizing(true);
                router.push('/dashboard');
            }

            // Set authorizing to false once check is complete
            setAuthorizing(false);
        } catch (error) {
            // In case of an error or missing token, redirect to login
            if (!isFooterItem) {
                router.push('/');
            }
            setAuthorizing(false); // Ensure to stop authorizing on error
        }
    }, [accessToken, isFooterItem, router]);

    if (authorizing) {
        return (
            <div className="absolute top-1/2 left-1/2">
                <div
                    className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"
                    role="status"
                >
                    <span className="sr-only">Loading...</span>
                </div>
            </div>
        );
    }

    // Render the ComingSoon component if the path matches a footer item
    if (isFooterItem) {
        return <ComingSoon />;
    }

    // Render children if everything is valid
    return <div>{children}</div>;
};

export default ValidateRoute;
