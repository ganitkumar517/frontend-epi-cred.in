'use client'

import React, { useState } from 'react'
import Banner from '@/components/author-page/Banner'
import { useGetBlogsByWriterNameQuery, useGetOverviewDataByIdQuery } from "@/store/api/blogApi";
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import AllBlog from '@/components/author-page/AllBlog'
import { useParams } from "next/navigation";
import Loading from '@/app/blog/loading';

interface ISelectedChips {
  id: string,
  color: string,
  name: string
}
const page = () => {
  const { authorId } = useParams();
  // Fetching job data using the query hook
  const [selectedChips, setSelectedChips] = useState<ISelectedChips[]>([]);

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
        <AllBlog selectedChips={selectedChips} setSelectedChips={setSelectedChips} writerName={data?.[0]?.name} />
        <Footer />
      </Nav>
    </div>
  )
}

export default page
