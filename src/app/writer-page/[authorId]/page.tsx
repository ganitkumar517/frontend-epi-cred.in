'use client'

import React from 'react'
import Banner from '@/components/author-page/Banner'
import { useGetOverviewDataByIdQuery } from "@/store/api/blogApi";
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import AllBlog from '@/components/author-page/AllBlog'
import { useParams } from "next/navigation";
import Loading from '@/app/blog/loading';

const page = () => {
  const { authorId } = useParams();
  // Fetching job data using the query hook
  const { data, isLoading, isError } = useGetOverviewDataByIdQuery({ overviewSlug: authorId });

  if (isLoading) {
    return (
      <Loading />
    );
  }

  return (
    <div>
      <Nav>
        <Banner data={data} />
        {/* <AllBlog data={data} /> */}
        <Footer />
      </Nav>
    </div>
  )
}

export default page
