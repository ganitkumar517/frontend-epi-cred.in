import React from 'react'
import Auth from './Auth'
import AuthMobile from './responsive/page'
export default function page() {
  return (
    <div>
      <div className='hidden lg:block'>
        <Auth />
      </div>
      <div className='block lg:hidden'>
        <AuthMobile />
      </div>
    </div>
  )
}
