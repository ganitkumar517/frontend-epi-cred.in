'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { validateRoutes } from '../../constants/validateRoutes';
import ComingSoon from './ComingSoon';

const ValidateRoute = ({ children }: { children: React.ReactNode }) => {
    const path = usePathname();
    // Normalize the path for matching
    const normalizedPath = path.replace(/^\//, '').replace(/\s+/g, '-').toLowerCase();

    // Check if the path matches any menu item
    const isFooterItem = validateRoutes.some(item => {
        const normalizedItem = item.replace(/\s+/g, '-').toLowerCase();
        return normalizedItem === normalizedPath;
    });

    // Render the ComingSoon component if the path matches a footer item and no children are provided
    if (isFooterItem) {
        return <ComingSoon />;
    }

    // Render children if they are provided
    return (
        <div>
            {children}
        </div>
    );
};

export default ValidateRoute;
