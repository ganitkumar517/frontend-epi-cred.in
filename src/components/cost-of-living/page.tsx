import React from 'react'
import CoastOfLiving from './CostOfLiving'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import FAQ from '@/components/home/FAQ'

export default function page() {
    return (
        <div>
            <Nav>

                <CoastOfLiving />
                <FAQ topic='living-calculator' />
                <Footer />
            </Nav>
        </div>
    )
}
