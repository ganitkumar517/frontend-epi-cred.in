import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import BlueAccordion from '../common/BlueAccordion'
import PurpleAccordion from '../common/PurpleAccordion'

export default function NonGovtScholarship() {
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Non-Government ' description='Scholarships' />
            <Description description='There are many non-government scholarships as well which you can apply for. The stipend or the amount you get will change according to your profile.' />
            <BlueAccordion title='1. The BHW Scholarship' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Only a woman who has got offer for admission to the US university for master’s or bachelor’s is eligible for this scholarship. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → A single payment of is $3,000 granted to cover educational costs  <br />
                            → The award can be used freely alongside other scholarships and grants, without any limitations.
                        </div>
                    </div>
                </div>
            } />
            <PurpleAccordion title='2. Aga Khan Foundation International Scholarship Programme' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description='Students from developing countries who have no other means of financing their studies and have applied for postgraduate studies.' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → Tuition fees and daily living expenses  <br />
                            → The funding split is like a 50% grant and the other half would be a loan.
                        </div>
                    </div>
                </div>
            } />
            <BlueAccordion title='3. Asian Women in Business Scholarship Fund' description={
                <div className='flex flex-col gap-6'>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>Who is eligible?</p>
                        <Description description=' Must be a woman from an Asian country. Plus, she should have an offer letter from a US university. If you were involved in any community service that would be a plus. ' />
                    </div>
                    <div>
                        <p className='md:text-sm text-xs font-bold'>What is Covered? </p>
                        <div className='font-light'>
                            → An award of $2500  <br />
                            → Leadership development and community service engagement opportunities
                        </div>
                    </div>
                </div>
            } />
        </div>
    )
}
