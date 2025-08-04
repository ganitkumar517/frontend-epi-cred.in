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

export default function page() {
    const tabItems = [
        { label: 'What is the cost-of-living comparison Tool? ', content: <WhatCost /> },
        { label: 'Cost of Living Comparison Tool', content: <CostTool /> },
        { label: 'Cost of living Comparison tool Process', content: <HowToApply /> },
        { label: 'Benefits of using the Cost of Living Comparison Tool', content: <Benefits /> },
        { label: 'Why is the Cost-of-Living Tool ideal for students?', content: <WhyCost /> },
        { label: 'Here are the top 5 reasons why of cost of living tool is best for students', content: <Reasons /> },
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
                <Footer />
            </Nav>
        </div>
    )
}
