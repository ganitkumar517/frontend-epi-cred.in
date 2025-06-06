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
      <Breadcrumbs aria-label="breadcrumb" separator={<ChevronRightIcon fontSize="small" sx={{ color: '#4479CE !important' }} />}>
        <Link underline="hover" sx={{ color: '#4479CE !important' }} href="/">
          {capitalize('Home')}
        </Link>
        <Link underline="hover" sx={{ color: '#4479CE !important' }} href="/blog">
          {capitalize('Blog')}
        </Link>
        {blogName &&
          <Typography sx={{ color: '#4479CE !important' }} noWrap className='w-32 md:w-64'>{capitalize(blogName)}</Typography>
        }
      </Breadcrumbs>
    </div>
  );
}
