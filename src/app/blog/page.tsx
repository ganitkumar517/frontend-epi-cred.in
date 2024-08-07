'use client'
import React from 'react'
import BlogLandingPage from './BlogLandingPage'
import Nav from '../layout/Nav'
import Footer from '../layout/Footer'
import { useSearchParams } from 'next/navigation'
import Blog from './BlogData'

export default function page() {
    const searchParams = useSearchParams()
    const search = searchParams.get('blogId')
    return (
        <div className='h-auto'>
            <Nav>
                {search == null ?
                    < BlogLandingPage /> :
                    <Blog />
                }
                <Footer />
            </Nav>
        </div>
    )
}
