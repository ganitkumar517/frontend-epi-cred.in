'use client'
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { usePathname } from 'next/navigation'; 
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { capitalize } from '@mui/material/utils';

// Define the static breadcrumbs data
const breadcrumbsData = [
  { text: 'Home', href: '/' },
  { text: 'Blog', href: '/blog' },
  { text: 'My Blog Post', href: '/blog/my-blog-post' }
];

export default function NavBreadcrumbs() {
  const pathname = usePathname();  
  const breadcrumbs = breadcrumbsData.filter(breadcrumb => pathname.startsWith(breadcrumb.href));

  return (
    <div role="presentation">
      <Breadcrumbs aria-label="breadcrumb" separator={<ChevronRightIcon fontSize="small" />}>
        {breadcrumbs.map((breadcrumb, index) => {
          const isLastBreadcrumb = index === breadcrumbs.length - 1;
          const isCurrentPath = pathname === breadcrumb.href; 

          return isLastBreadcrumb ? (
            <Typography
              key={index}
              color={isCurrentPath ? 'primary' : 'text.primary'}  
              className={`font-sarabun ${isCurrentPath ? 'text-blue-500' : 'text-[#4479CE]'}`} 
            >
              {capitalize(breadcrumb.text)}
            </Typography>
          ) : (
            <Link
              key={index}
              underline="hover"
              color={isCurrentPath ? 'primary' : 'inherit'} 
              href={breadcrumb.href}
              className={`text-[#4479CE] font-sarabun ${isCurrentPath ? 'text-blue-500' : ''}`} 
            >
              {capitalize(breadcrumb.text)}
            </Link>
          );
        })}
      </Breadcrumbs>
    </div>
  );
}
