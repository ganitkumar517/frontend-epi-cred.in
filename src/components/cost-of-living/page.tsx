import React from 'react'
import CoastOfLiving from './CostOfLiving'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import FAQ from '@/components/home/FAQ'
import TabsCard from '../common/TabsCard'
import OurTools from '../common/OurTools'
import OurServices from '../common/OurServices'
import FaqPage from './Faq'
import WhatCost from './WhatCost'
import CostTool from './CostTool'
import HowToApply from './HowToApply'
import Benefits from './Benefits'
import WhyCost from './WhyCost'
import Reasons from './Reasons'
import AuthorName from '../common/AuthorName'

export default function page() {

    const tabItems = [
        { label: 'Cost of Living Tool', content: <WhatCost /> },
        { label: 'Tool Overview', content: <CostTool /> },
        { label: 'How It Works', content: <HowToApply /> },
        { label: 'Key Benefits', content: <Benefits /> },
        { label: 'Why this tool is ideal for students', content: <WhyCost /> },
        { label: 'Top Reasons', content: <Reasons /> },
    ];

    return (
        <div>
            <Nav>

                <CoastOfLiving />
                <div className='lg:px-20 md:px-10 px-4 mt-12'>
                    <TabsCard tabs={tabItems} />
                </div>

                <OurTools />
                <OurServices />
                <FaqPage />
                <AuthorName authorId='Simran-Jakhar-4' />
                <Footer />
            </Nav>
        </div>
    )
}
