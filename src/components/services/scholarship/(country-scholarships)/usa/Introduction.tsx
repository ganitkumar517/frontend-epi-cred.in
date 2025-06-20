import React from 'react'
import Description from '../common/Description'
import CTAButton from '../common/CTAButton'
import TitleToDescription from '../common/TitleToDescription'
import ColorCard from '../common/ColorCard'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'
import HowToApply from './HowToApply'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Introduction() {

    return (
        <div className='flex flex-col gap-8'>
            <div className='flex flex-col gap-4'>
                <Description description='If you are an Indian student and have made up your mind to go for your higher studies in the US, well, that is a great choice. In the USA, there are many top-ranked universities in the world, and you are likely to get a high ROI. ' />
                <Description description='Even recent data says that in the last academic year, 30% of the international students in the US were Indians. But going for your higher studies in the US might burn a hole in your pocket because fees in these top institutions and living expenses are very high. ' />
                <Description description='This is why Scholarships for Indian Students in the US can help decrease that burden. My aim in this blog is to make you aware of some of the best scholarships that you can apply to if you are planning to pursue your higher studies in the US. In the end, I will also provide some tips that will help you maximize your chances of getting a scholarship. ' />
            </div>
            <CTAButton description='Unlock Global Education Opportunities' buttonText='Get Expert Scholarship Guidance for Free! ' onClick={() => { }} />
        </div>
    )
}
