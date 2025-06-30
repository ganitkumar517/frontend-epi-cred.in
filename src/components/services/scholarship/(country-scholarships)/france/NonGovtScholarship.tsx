import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'

export default function NonGovtScholarship() {
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Non-Government ' description='Scholarships' />
            <BlueAccordion title='1. Amba Dalmia Scholarship ' description={
                <div className='flex flex-col gap-4'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='This scholarship is for young women who wish to pursue higher studies in France in various fields such as Arts, Sculpture, Cinema, Ballet, Opera, Painting, Photography, Oenology, Culinary studies, Tailoring, Stitching and Fashion, Music, Theatre, and Sports.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div>
                            → Endowment of INR 25 lakhs
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
