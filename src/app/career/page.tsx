import React from 'react'
import CarrerPage from '../../components/career-page/page'

const page = () => {
  return (
    <div>
       <head>
                <title>Join EpiCred – Build Your Career in Education Finance</title>
                <meta
                    name="description"
                    content="Explore exciting career opportunities at EpiCred! Join our team and help students secure the best education loans for studying in India and abroad. Apply now and grow with us!"
                />
                <meta
                    property="og:title"
                    content="Join EpiCred – Build Your Career in Education Finance"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"/>
                <meta
                    property="og:description"
                    content="Explore exciting career opportunities at EpiCred! Join our team and help students secure the best education loans for studying in India and abroad. Apply now and grow with us!"
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/career" />
            </head>
      <CarrerPage/>
    </div>
  )
}

export default page
