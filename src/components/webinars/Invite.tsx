import React from 'react'


const Invite = () => {
 
  return (
    <div className='flex flex-col justify-center items-center text-center  space-y-4'>
        <h1 className='text-[32px] font-bold'>Invite Your <span className='text-gradient'>Friends</span> </h1>
        <p className='text-[20px]'>We work with you to identify areas for improvement, develop effective communication <br/>strategies, and provide ongoing support and guidance.</p>
        <div className='py-12'>

        <button
            className="shin bg-custom-effect p-3 w-[200px] rounded-full   text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            
          >
           Share about the event
          </button>
        </div>
    </div>
  )
}

export default Invite
