import React from 'react'
import Heading from './Heading'
import Highlighter from '../../../public/about/vector/our-vision-highlighter.svg'
import HighlighterBoard from '../../../public/about/vector/our-vision-board.svg'
import SharedBoardSvg from '../../../public/about/shared-board.svg'
import MilestoneSvg from '../../../public/about/milestones-of-business.svg'
import Image from 'next/image'
export default function OurVision() {
    return (
        <section className="lg:px-28 py-20 px-4 md:px-10 flex flex-col items-center" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='mb-28'>
                <Heading startText={"Our "} endText={"Vision & Mission"} HighLighterComponent={<><Image src={HighlighterBoard} className='hidden md:block absolute -right-10 top-1' alt='highlighter' /></>} />
            </div>
            <div className='flex gap-12 flex-col lg:flex-row'>
                <div className='flex flex-col gap-2 items-center bg-[#FCF3DB] border border-[#8C7B39] rounded-3xl p-9 max-w-[527px] '>
                    <Image src={SharedBoardSvg} alt='shared-border.svg' />
                    <p className='text-xl'>Our vision is to enable individuals to realize their educational aspirations by offering transparent and affordable loans, free from hidden charges and collateral requirements.</p>
                </div>
                <div className='flex flex-col gap-2 items-center bg-[#F0DFF3] border border-[#D171E1] rounded-3xl p-9 max-w-[527px] '>
                    <Image src={MilestoneSvg} alt='milestone.svg' />
                    <span className='text-xl'><span className='text-gradient font-bold'>EpiCred</span> is committed to making education financing accessible to all, ensuring that every student can pursue their academic dreams without financial barriers.</span>
                </div>
            </div>
        </section>
    )
}
