import React from 'react'
import TitleToDescription from '../common/TitleToDescription'
import Description from '../common/Description'
import PointWithCheck from '../common/PointWithCheck'
import ContactForm from '../common/ContactForm'

export default function Tips() {
    return (
        <div className='flex flex-col gap-8'>
            <TitleToDescription title='TIPS ' description=' for the Indian Students' />
            <div className='flex flex-col gap-4'>
                <PointWithCheck description={"Before applying, first take time to research the Scholarship and the type of financial aid it offers, etc."} />
                <PointWithCheck description={"While applying, customize your statement and essays which reflect the scholarship objective and match the criteria. "} />
                <PointWithCheck description={"Include professionals and attach academic achievement letters of recommendation, which positively impact your application."} />
                <PointWithCheck description={"Some scholarships may require interviews, practice common questions and scenarios, and try to give two or three mock interviews. "} />
            </div>
            {/* <ContactForm isShow={true} onClose={function (formSubmitted: boolean): void {
                throw new Error('Function not implemented.')
            }} prize={'Scholarship UK'} leadBySource={''} country={''} onClickName={''} /> */}
            <Description description='Students can begin their journey without worrying about money thanks to these scholarships. The main objective of this scholarship is to assist them in fulfilling their aspiration to study in the United Kingdom. Before applying for the scholarship, review the eligibility requirements and ensure that you meet the application deadlines. These scholarships significantly reduce financial stress and open doors to world-class education in the UK. Set out on your journey and advance your career. ' />
        </div>
    )
}
