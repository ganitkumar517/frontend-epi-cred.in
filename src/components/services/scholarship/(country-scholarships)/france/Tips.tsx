import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Tips() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Tips to Increase Your Chances ' description=' to Get a Scholarship in France ' />
            <Description description='All these are much sought-after scholarships, and due to that very reason, it is quite challenging to get one. There are some criteria for eligibility, but clearing them alone is not enough. You will need to work harder to make the most of your opportunity and increase your chances of getting a scholarship. and get a scholarship to study in France.' />
            <p className='md:text-sm text-xs font-bold'>Follow these tips: </p>
            <div className='flex flex-col gap-4'>
                <PointWithCheck description={"Most scholarships, such as Eiffel Excellence and Charpak programs, require strong academic records. A minimum 7.5 CGPA out of 10 is needed. Maintain a good academic record. "} />
                <PointWithCheck description={"Write an honest and well-structured SOP that highlights your academic achievements, extracurricular activities, leadership qualities, and future goals. Show how the scholarship will help you achieve them. "} />
                <PointWithCheck description={"Double-check that all required documents are included, properly formatted, and free from errors before submitting. "} />
            </div>
            {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                throw new Error('Function not implemented.')
            }} prize={'Scholarship France'} leadBySource={''} country={''} onClickName={''} /> */}
            <Description description='Scholarships can help you a lot in managing your budget for studying in France. But it is also a fact that some of the expenses need to be covered by an education loan as not all scholarships will offer full living costs and institution fees. Education loans help in this to cover a major portion of your expenses.   ' />
            <Description description='Now. If you are confused about education loans or finding it difficult to understand the terms, you should seek help from EpiCred. We have expertise in this, and we are also partnered with many banks and NBFCs. We can help you get the best loan at the cheapest interest rate possible. Our team of loan experts will help you in each step by taking care of everything till disbursement. All this is free of cost. ' />
        </div>
    )
}
