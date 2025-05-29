import React from 'react'

const NeedBlock = () => {
  return (
    <div>
      <div className=''>
        <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
          Who Need
          <span className='text-gradient'> A Blocked Account?</span>
        </h2>
        <div className='md:text-sm  text-xs lg:px-20 md:px-10 px-4 font-light'>
          <p className='py-6'>The first step is to figure out if you need a blocked account. A blocked account may be necessary for the following group of people to prove German authorities that they can survive in the country for a minimum duration of 12 months </p>
          <ul className='list-decimal list-inside space-y-4 font-normal mt-6 md:text-sm  text-xs'>
            <li> International students </li>
            <li>Job seeking individuals</li>
            <li>Visa for vocational training or an apprenticeship</li>
            <li>Visa for German language training</li>
            <li>Visa for the recognition of foreign academic and professional qualifications</li>
            <li>Au-pair</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default NeedBlock
