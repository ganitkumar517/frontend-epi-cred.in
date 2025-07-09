import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck'
import React from 'react'

export default function WhyStudy() {
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <Description description='New Zealand has become quite a popular destination among Indian students. Here, you get quality education in a safe learning environment. However, before getting too excited, you must have an idea about how much it is going to cost you. There are a lot of expenses involved apart from the fees.' />
            <Description description='Studying in any foreign country is not cheap, and New Zealand is no exception here. You will have to spend money on accommodation, travel, food, visa and so on. Let us go into detail about how much an Indian student would be spending if he/she went to study in New Zealand.' />
            <div className='flex flex-col gap-4 mt-6'>
                <DescriptionToTitle description='Why Study ' title=' in New Zealand?' />
                <Description description='To begin with, let’s quickly understand why you should study in New Zealand.' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"The first reason one should seek more education in New Zealand is that every major university there has been ranked among the top 2% worldwide. This implies that as a student you will have the opportunity to learn from the best and it will equip you for your future employment."} />
                    <PointWithCheck description={"The Global Peace Index ranks New Zealand as the fourth most peaceful nation in the world. That is only one of the numerous reasons why students from all over the world are picking it as their place of study. New Zealand will offer you a safe and welcoming environment conducive to academic focus and personal well-being. This will help you focus on your studies without constant worries about personal safety."} />
                    <PointWithCheck description={"New Zealand's students rank 5ᵗʰ globally for creative thinking. This shows how much the country cares about teaching students to think out of the box, solve problems, and come up with new ideas."} />
                    <PointWithCheck description={"Studying in New Zealand gives a chance to gain knowledge from various backgrounds and cultures and attain knowledge. New Zealand has attracted migrants from many parts of the world including Europe, Asia, Pacific Islands, Middle East and other regions."} />
                </div>
            </div>
        </div>
    )
}
