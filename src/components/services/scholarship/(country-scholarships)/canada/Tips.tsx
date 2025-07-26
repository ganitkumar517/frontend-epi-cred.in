import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Tips() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Tips to Increase Your Chances ' description=' to Get a Scholarship in Canada ' />
            <div className='flex flex-col gap-4'>
                <PointWithCheck description={"It would be better if you highlight your leadership, achievements and community service work through your documents like SOP, CV and even LOR. The committee does value these things"} />
                <PointWithCheck description={"In the case of a need-based scholarship, try to show your financial hardships and emphasize how this scholarship will reduce the burden."} />
                <PointWithCheck description={"Avoid misrepresentation, as it can lead to disqualification. They like honesty and if they find that the information given by you was false, you will outrightly be rejected "} />
            </div>
            {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                throw new Error('Function not implemented.')
            }} prize={'Scholarship Canada'} leadBySource={''} country={''} onClickName={''} /> */}
        </div>
    )
}
