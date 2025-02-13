'use client'

import React from 'react'
import Banner from '@/components/author-page/Banner'
import { useGetOverviewDataByIdQuery } from "@/store/api/blogApi";
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import AllBlog from '@/components/author-page/AllBlog'
import { useParams } from "next/navigation";

const page = () => {
    const { Id } = useParams();
    // Fetching job data using the query hook
    const { data, isLoading, isError } = useGetOverviewDataByIdQuery({overviewId: Id});
   
  console.log(data)
  return (
    <div>
      <Nav>
        <Banner data={data}/>
        <AllBlog selectedChips={[]} setSelectedChips={undefined}/>
        <Footer/>
      </Nav>
    </div>
  )
}

export default page
