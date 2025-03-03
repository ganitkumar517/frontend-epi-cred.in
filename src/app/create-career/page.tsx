import React from 'react'
import CreateCareer from '../../components/create-career/page'

const page = () => {
  return (
    <div>
      <head>
                <title>Post a Job – Hire the Best Talent with EpiCred</title>
                <meta
                    name="description"
                    content="Create and post job listings to find top talent for your organization. Reach qualified candidates and streamline your hiring process with EpiCred. Start hiring today!"
                />
                <meta
                    property="og:title"
                    content="Post a Job – Hire the Best Talent with EpiCred"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"/>
                <meta
                    property="og:description"
                    content="Create and post job listings to find top talent for your organization. Reach qualified candidates and streamline your hiring process with EpiCred. Start hiring today!"
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/create-career" />
            </head>
      <CreateCareer/>
    </div>
  )
}

export default page
