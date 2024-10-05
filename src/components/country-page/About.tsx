import React from 'react'

const About = ({ data }: { data: any }) => {
  return (
    <div className='flex flex-col justify-center items-center space-y-10 mt-20'>
      <h1 className='text-3xl font-bold text-gradient text-gradient text-center mx-2'>About studying in {data?.name}</h1>
      <div className=' flex flex-col justify-start md:mx-20 mx-6 lg:mx-36'>
        <p className='text-justify'>{data?.about}</p>
      </div>
    </div>

  )
}

export default About
