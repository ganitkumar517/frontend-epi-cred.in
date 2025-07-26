import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Tips() {
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='TIPS ' description=' to Select in an Australian Scholarship ' />
            <div className='flex flex-col gap-4'>
                <PointWithCheck description={"Apply early – don’t wait for deadlines."} />
                <PointWithCheck description={"Make your motivation letter personal and goal-oriented."} />
                <PointWithCheck description={"Double-check all documentation before submission."} />
                <PointWithCheck description={"Practice for interviews if required."} />
            </div>
            {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                throw new Error('Function not implemented.')
            }} prize={'Scholarship Australia'} leadBySource={''} country={''} onClickName={''} /> */}
        </div>
    )
}
