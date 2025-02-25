import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Mission() {
    return (
        <div className='lg:py-16 py-10 lg:px-20  px-4 flex flex-col gap-10 md:gap-16'>
            <div className='text-2xl md:text-4xl text-center'>Our Mission: <span className='text-gradient font-bold block md:inline'>Affordable Education Abroad for Everyone</span></div>
            <div className='lg:hidden flex justify-between text-center lg:text-start text-xs  w-auto gap-5 '>
                <div>
                    <p className='text-sm font-bold'>200 Cr+</p>
                    <p>Total loan amount disbursed</p>
                </div>
                <div>
                    <p className='text-sm font-bold'>1,000+</p>
                    <p>Students Assisted</p>
                </div>
            </div>
            <p className='lg:hidden text-xs font-bold text-center'>Apply for your education loan with Epicred and qualify for a scholarship</p>
            <div className='flex items-center gap-2 justify-between'>
                <div className='text-center md:h-[220px] h-auto bg-[#F5F6F7] rounded-2xl flex flex-col justify-center whitespace-normal md:whitespace-nowrap  items-center py-3 w-auto lg:w-[248px] px-3 lg:px-8 md:py-3 text-[8px] md:text-base gap-4 '>
                    Need-Based Scholarship
                    <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/explore-more/vblgaxwdk3c1cpqq4jgu.svg" alt="need-based-scholarship" priority width={184} height={80} />
                    <div className='flex items-center gap-1'>
                        <p className='md:text-2xl text-[10px] font-bold'>100%</p>
                        <p>Tuition fee</p>
                    </div>
                </div>
                <div className='text-center md:h-[220px] h-auto bg-[#F5F6F7] rounded-2xl flex flex-col justify-center whitespace-normal md:whitespace-nowrap  items-center py-3 w-auto lg:w-[248px] px-3 lg:px-8 md:py-3 text-[8px] md:text-base gap-4 '>
                    Merit-Based Scholarship
                    <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/explore-more/xvuzugr6e3czhn4jraot.svg" alt="merit-based-scholarship" priority width={184} height={80} />
                    <p className='md:text-2xl text-[10px] font-bold'>$ 20,000</p>
                </div>
                <div className='text-center md:h-[220px] h-auto bg-[#F5F6F7] rounded-2xl flex flex-col justify-center whitespace-normal md:whitespace-nowrap  items-center py-3 w-auto lg:w-[248px] px-3 lg:px-8 md:py-3 text-[8px] md:text-base gap-4 '>
                    Women-in-STEM Scholarship
                    <Image src="https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/explore-more/mszb5pbfksxk82fyvzzj.svg" alt="women-stem-scholarship" priority width={184} height={80} />
                    <p className='md:text-2xl text-[10px] font-bold'>$ 50,000</p>
                </div>
                <div className='hidden lg:flex flex-col  w-auto gap-5 '>
                    <div>
                        <p className='text-2xl font-bold'>200 Cr+</p>
                        <p>Total loan amount disbursed</p>
                    </div>
                    <div>
                        <p className='text-2xl font-bold'>1,000+</p>
                        <p>Students Assisted</p>
                    </div>
                </div>
            </div>
            <div className='flex flex-col justify-center items-center gap-8'>
                <p className='hidden lg:block text-lg font-bold text-center'>Apply for your education loan with Epicred and qualify for a scholarship</p>
                <Link
           href="/services/scholarships" aria-label="scholarship"
          >
            <button
              style={{
                background: "linear-gradient(180deg, #390342 0%, #021339 100%)",
              }}
              className="relative  flex h-[50px] max-w-64 px-8 lg:mt-8 font-bold items-center justify-center rounded-full overflow-hidden text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
            >
              <span className="relative z-10">Explore Scholarships</span>
            </button>
          </Link>
            </div>
        </div>
    )
}
