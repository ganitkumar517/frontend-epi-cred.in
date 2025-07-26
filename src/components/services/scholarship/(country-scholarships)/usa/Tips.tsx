import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Tips() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Tips to Increase Your Chances ' description='to Get a Scholarship in the USA' />
            <Description description='These scholarships are very popular ones, and this is why it is a bit tough to get one. There are certain eligibility criteria but meeting them won&apos;t be enough. You will have to put more effort here so that you can maximize your chances of getting a scholarship to study in the US. ' />
            <p className='md:text-sm text-xs font-bold'>Follow these tips: </p>
            <div className='flex flex-col gap-4'>
                <PointWithCheck description={"It would be better if you highlight your leadership, achievements and community service work through your documents like SOP, CV and even LOR. The committee does value these things."} />
                <PointWithCheck description={"In the case of a need-based scholarship, try to show your financial hardships and emphasize how this scholarship will reduce the burden."} />
                <PointWithCheck description={"Do not try to fake something because they like honesty and if they find that the information given by you was false, you will outrightly be rejected."} />
            </div>
            {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                throw new Error('Function not implemented.')
            }} prize={'Scholarship USA'} leadBySource={''} country={''} onClickName={''} /> */}
            <Description description='Scholarships can help you a lot in managing your budget for studying in the USA. But it is also a fact that some of the expenses need to be covered by an education loan as not all scholarships will offer full living costs and institution fees. Education loans help to cover a major portion of your expenses.' />
            <Description description='Now. If you are confused about education loans or finding it difficult to understand the terms, you should seek help from EpiCred. We have expertise in this, and we are also partnered with many banks and NBFCs. We can help you get the best loan at the cheapest interest rate possible. Our team of loan experts will help you in each step by taking care of everything till disbursement. All this is free of cost.' />
        </div>
    )
}
