'use client';
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { capitalize } from '@mui/material/utils';

export default function NavBreadcrumbs({ blogName }: { blogName: string }) {
  return (
    <div role="presentation">
      <Breadcrumbs aria-label="breadcrumb" separator={<ChevronRightIcon fontSize="small" className='-mx-2' sx={{ color: '#4479CE !important' }} />}>
        <Link className='text-xs md:text-sm !font-sarabun' underline="hover" sx={{ color: '#4479CE !important' }} href="/">
          {capitalize('Home')}
        </Link>
        <Link className='text-xs md:text-sm !font-sarabun' underline="hover" sx={{ color: '#4479CE !important' }} href="/blog">
          {capitalize('Blog')}
        </Link>
        {blogName &&
          <Typography sx={{ color: '#4479CE !important' }} noWrap className=' text-xs md:text-sm !font-sarabun w-32 md:w-64 -mb-0.5'>{capitalize(blogName)}</Typography>
        }
      </Breadcrumbs>
    </div>
  );
}
