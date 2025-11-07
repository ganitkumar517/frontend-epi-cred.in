import Image from 'next/image'
import React from 'react'
import WriteBlogIcon from '../../../public/image/write-blog-icon.svg'
import { useRouter } from 'next/navigation'
export default function WantToWrite() {
    const router = useRouter()
    return (
        <div className='py-16 flex justify-between items-center flex-col gap-20 -mb-10' style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')", backgroundSize: 'contain' }}
        >
            <h2 className='font-bold md:text-3xl text-xl text-[#3A3A3A]'>Want to Write <span className='text-gradient'>Blogs</span> for Us ?</h2>
            <div>
                <Image src={WriteBlogIcon} alt='blog-write' width={300} height={300} />
            </div>
            <div className='flex flex-col items-center gap-4'>
                <button className='py-2 rounded-xl font-bold w-40 text-white bg-custom-effect md:text-sm text-xs' onClick={() => router.push('/blog/create')}>Write Blog</button>
                <p className='md:text-sm text-xs text-[#3A3A3A]'>Fill out this form to get approval</p>
            </div>
        </div>
    )
}
