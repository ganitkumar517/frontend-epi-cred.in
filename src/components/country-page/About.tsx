import React from 'react'

const About = ({ data }: { data: any }) => {
  return (
    <div className='flex flex-col justify-center items-center space-y-10 mt-20'>
      <h1 className='text-3xl font-bold text-gradient text-gradient'>About studying in {data?.name}</h1>
      <p className='mx-28'>{data?.about}</p>
    </div>
  )
}

export default About
