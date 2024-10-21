import React from 'react'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import Banner from '../../components/common/Banner'


export default function page() {
    return (
        <Nav>
            <div className='home-page'>
            <Banner title={<>Budget Planner</>}
                        description={<>Track expenses, set goals, and plan for the future with our easy-to-use budget calculator.</>}
                        imageSrc="/tools/budget-planner.svg"
                    />
            </div>
            <Footer />
        </Nav>
    )
}
