import React from 'react'
import Heading from './Heading'
import Founder from '../../../public/country-image/Founder.svg'
import Founders from '../../../public/country-image/Founders.svg'
import Highlighter from '../../../public/about/vector/founder-section-highlighter.svg'
import Image from 'next/image'
export default function FounderSection() {
    return (
        <section className="px-44 py-24 flex flex-col items-center " style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='mb-28'>
                <Heading startText={"Meet Our"} endText={"Founders"} HighLighterComponent={""} />
            </div>
            <div className='flex gap-12'>
            <Image src={Founders} alt="founders" className='object-fill'/>
               <Image src={Founder} alt="founder"/>
                
            </div>
        </section>
    )
}
