import AboutUs from '@/components/about-us/AboutUs'
import React from 'react'

export default function page() {
    return (
        <div>
             <head>
                <title>About Us – Empowering Education Financing with EpiCred</title>
                <meta
                    name="description"
                    content="Learn about EpiCred, your trusted partner in education loans. We help students secure the best study loans for India and abroad with easy comparisons and seamless applications."
                />
                <meta
                    property="og:title"
                    content="About Us – Empowering Education Financing with EpiCred"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"/>
                <meta
                    property="og:description"
                    content="Learn about EpiCred, your trusted partner in education loans. We help students secure the best study loans for India and abroad with easy comparisons and seamless applications."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/about-us" />
            </head>
            <AboutUs />
        </div>
    )
}
