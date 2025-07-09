import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Overview() {
    const tableData = [
        {
            expense: 'Tuition (Public)',
            cost: '$12,000 – $35,000',
        },
        {
            expense: 'Tuition (Private)',
            cost: '$30,000 – $41,000',
        },
        {
            expense: 'Room & Board',
            cost: '$8,000 – $15,000',
        },
        {
            expense: 'Health Insurance',
            cost: '$1,200 – $2,500',
        },
        {
            expense: 'Books & Supplies',
            cost: '$500 – $1,500',
        },
        {
            expense: 'Personal Expenses',
            cost: '$2,000 – $3,000',
        },
        {
            expense: 'Transportation',
            cost: '$300 – $800',
        },
        {
            expense: 'Total Estimate',
            cost: '$32,000 – $70,000/year',
        },
    ];


    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle title='Costs in USA' description='Overview of Study ' />
            <div className='flex flex-col gap-4'>
                <Description description='Studying in the US provides unparalleled academic and career opportunities, but what it costs lets us understand the total cost, which includes tuition fees, cost of living, accommodation, travelling, and everything. This will help you understand how to make a financial budget effectively' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Tuition fees"} />
                    <Description description='The cost is based on the university/colleges in the USA. Tuition fees are one of the biggest burdens for students when studying in the USA. The fees depend on the type of institution:' />
                    <p className='font-bold md:text-sm text-xs'>→ Public University:</p>
                    <Description description='For international students, tuition fees are approximately $11,260 -$41,000/year.' />
                    <p className='font-bold md:text-sm text-xs'>→ Private University:</p>
                    <Description description='The University costs are often divided into top-tier institutions and tier-2, 3 universities. The tuition fees are much higher than those of a public university. Sometimes the cost is 2x times to the public university. Students get multiple offers, like on-campus housing or off-campus living.' />
                    <p className='font-bold md:text-sm text-xs'>→ On-Campus:</p>
                    <Description description='If the student chooses on-campus housing with food and other accommodations, the cost is around $8000-$15,000/ year.' />
                    <p className='font-bold md:text-sm text-xs'>→ Off-Campus:</p>
                    <Description description='On-campus housing and accommodation can be a little cheaper compared to off-campus living. It also varies with the location.' />
                    <Description description='The cost of accommodation mainly depends on the places, like metropolitan cities have higher rent and cost of living as compared to smaller towns or cities.' />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<div className='font-bold'>Books and stationery</div>} />
                    <Description description='The book cost and other stationery items may vary for the technical or non-technical students. Technical books may be costlier, but colleges offer a library, and now the time everyone uses laptops, digital services, it may reduce the cost of buying books instead of using digital notes or books. ' />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<div className='font-bold'>Personal expense</div>} />
                    <Description description={`The day-to-day cost of living is dependent on the students. It's dependent upon lifestyle choices and personal money management.`} />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<div className='font-bold'>Health Insurance</div>} />
                    <Description description='It is compulsory for international students. Every international student who is pursuing any course must have health insurance, and the cost depends on the plan. The general cost of health insurance is $1200-$2500/ year.' />
                    <Description description='Some universities or colleges include the cost of health insurance in the fee structure.' />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<div className='font-bold'>Transportation</div>} />
                    <Description description='Most of the students choose to live on campus or li colleges, and the cost of transportation is not much. As the US public transportation is good and frequent services so the cost for traveling and expiring is $300-$800/year.' />
                </div>
            </div>
            <Description description='The cost of studying in the USA includes tuition fees, which generally range from $12,000 to $41,000 per year, depending on the university and program. In addition to tuition, international students should also budget for other expenses such as:' />
            <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            {['Expense ', 'Estimated Range (USD/year)'].map(
                                (header, index) => (
                                    <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
                                        {header}
                                    </TableCell>
                                )
                            )}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {tableData.map((row, index) => (
                            <TableRow
                                key={index}
                                sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                            >
                                <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.expense}</TableCell>
                                <TableCell sx={{ border: '1px solid black' }}>{row.cost}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <CTAButton buttonText='Use the Tool!' onClick={() => window.location.href = '/cost-of-studying-abroad'} description='Use Our Cost of Studying Abroad Tool to Find Out How Much Funds You Need' />
        </div>
    )
}
