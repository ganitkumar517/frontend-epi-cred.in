'use client';

import React from 'react';
import ComingSoon from './coming-soon/comingsoon';
import Error from './error/404error';
import { useLocation } from 'react-router-dom';
import footerItems from '../app/layout/footeritems'; 

export default function ValidateRoute({ children }: any) {
  const location = useLocation();
  const path = location.pathname;

  // Check if the path matches any menu item
  const isFooterItem = footerItems.some(item => `/${item.replace(/\s+/g, '-').toLowerCase()}` === path);

  // Check if the path ends with '-error'
  const isErrorPath = path.endsWith('-error');

  if (isFooterItem) {
    return <ComingSoon />;
  } else if (isErrorPath) {
    return <Error />;
  }

  return (
    <div>
      {children}
    </div>
  );
}
