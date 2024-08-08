'use client'
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { capitalize } from '@mui/material/utils';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// Static JSON data for breadcrumbs
const breadcrumbsData = [
  { text: 'Home', href: '/Home' },
  { text: 'Blog', href: '/blog' },
  { text: 'My Blog Post', href: '/blog/my-blog-post' }
];

export default function NavBreadcrumbs() {
  function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    event.preventDefault();
    console.info('You clicked a breadcrumb.');
  }

  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb" separator={<ChevronRightIcon fontSize='small' className='text-[#4479CE]' />}>
        {breadcrumbsData.map((breadcrumb, index) => (
          index !== (breadcrumbsData.length - 1) && (
            <Link
              key={index}
              underline="hover"
              color="inherit"
              href={breadcrumb.href}
              className='text-[#4479CE] font-sarabun'
            >
              {capitalize(breadcrumb.text)}
            </Link>
          )))}
        {breadcrumbsData.length > 0 && (
          <Typography color="text.primary " className='font-sarabun text-[#4479CE]'>
            {capitalize(breadcrumbsData[breadcrumbsData.length - 1].text)}
          </Typography>
        )}
      </Breadcrumbs>
    </div>
  );
}
