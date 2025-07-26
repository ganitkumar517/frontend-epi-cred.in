import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Tips() {
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='Tips to Maximize Your Chances ' description=' to Get a Scholarship in New Zealand' />
            <Description description='These scholarships are much sought after, which is one of the reasons why it is so difficult to get one. Although there are established requirements, merely passing these will not be enough. You will have to work even harder to make yourself eligible to be awarded a scholarship to study in New Zealand.' />
            <p className='md:text-sm text-xs font-bold'>Follow these tips: </p>
            <div className='flex flex-col gap-4'>
                <PointWithCheck description={"It would be better if you highlight your leadership, achievements, and community service work through your documents like SOP, CV, and even LOR. The committee does value these things."} />
                <PointWithCheck description={"In the case of a need-based scholarship, try to show your financial hardships and emphasize how this scholarship will reduce the burden. "} />
                <PointWithCheck description={"Do not try to fake something because they like honesty, and if they find that the information you provided was false, your application may be rejected outright. "} />
            </div>
            {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                throw new Error('Function not implemented.')
            }} prize={'Scholarship New Zealand'} leadBySource={''} country={''} onClickName={''} /> */}
            <Description description='If you are confused about anything or do not have any idea about which scholarship would be the best, connect with EpiCred. We will help you in this process by evaluating your profile and then suggesting the best options for you. Some scholarships also ask for essays or SOPs. We will help you with that as well and write personalized content that will increase your chances.' />
            <Description description='In a nutshell, if you are in a state of perplexity about the scholarship choice, reach out to EpiCred, and we will sort everything for you.' />
        </div>
    )
}
