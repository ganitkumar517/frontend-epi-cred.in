import React from 'react'
import Scholarship from '../../../components/services/scholarship/page'

const page = () => {
  return (
    <div>
      <head>
        <title>Find Scholarships for Studying Abroad</title>
        <meta
          name="description"
          content="Discover the best scholarships for international students. Apply for financial aid to reduce your study abroad expenses."
        />
        <meta
          property="og:title"
          content="Find Scholarships for Studying Abroad"
        />
        <meta property="og:image" content="/services/scholarship.svg" />
        <meta
          property="og:description"
          content="Discover the best scholarships for international students. Apply for financial aid to reduce your study abroad expenses."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://epicred.in/services/scholarships" />
      </head>
      <Scholarship />
    </div>
  )
}

export default page
