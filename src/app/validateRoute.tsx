'use client';

import React from 'react';
import ComingSoon from './coming-soon/comingsoon';
import Error from './error/404error';
import { useLocation } from 'react-router-dom';
import footerItems from '../app/layout/footerItems';

const ValidateRoute = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const path = location.pathname;

  // Normalize the path for matching
  const normalizedPath = path.replace(/^\//, '').replace(/\s+/g, '-').toLowerCase();

  // Check if the path matches any menu item
  const isFooterItem = footerItems.some(item => {
    const normalizedItem = item.replace(/\s+/g, '-').toLowerCase();
    return normalizedItem === normalizedPath;
  });

  // Render the ComingSoon component if the path matches a footer item and no children are provided
  if (isFooterItem) {
    return <ComingSoon />;
  }

  // Render the Error component if the path does not match any footer item and no children are provided
  if (!isFooterItem && !children) {
    return <Error />;
  }

  // Render children if they are provided
  return (
    <div>
      {children}
    </div>
  );
};

export default ValidateRoute;
