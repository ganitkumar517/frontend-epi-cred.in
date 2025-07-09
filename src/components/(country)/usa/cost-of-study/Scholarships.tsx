import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck';
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Scholarships() {
    const tableData = [
        {
            category: 'Government Scholarships',
            rows: [
                {
                    name: 'Chevening Scholarships',
                    feature: 'Tuition fees, travel allowances, cost of visa application, other travel grants.',
                },
                {
                    name: 'Commonwealth Scholarship',
                    feature: 'Fees, travel and accommodation allowances',
                },
                {
                    name: 'Great Scholarship',
                    feature: '£10,000 for 1 year master’s program.',
                },
            ],
        },
        {
            category: 'Private Scholarship',
            rows: [
                {
                    name: `Women's Scholarships from the British Council`,
                    feature: 'You get stipend for living expenses',
                },
                {
                    name: 'Charles Wallace India Trust (CWIT)',
                    feature: 'Substantial amount given to cover costs',
                },
                {
                    name: 'Felix Scholarship',
                    feature: '50% grant and other half would be a loan',
                },
            ],
        },
        {
            category: 'University-Specific Scholarship',
            rows: [
                {
                    name: 'University of Oxford – Clarendon Fund',
                    feature: 'Full tuition and colleges fees, and accommodation.',
                },
                {
                    name: 'University of Cambridge – Gates Cambridge Scholarship',
                    feature: 'Full cost of studying including tuition fees and other allowances.',
                },
                {
                    name: 'University of Birmingham – India Outstanding Achievement Scholarship',
                    feature: 'Financial aid up to £5,000 for tuition fees.',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Scholarships ' description=' and Financial Aid' />
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <PointWithCheck description={<div className='font-bold'>Education Loan for the cost of study</div>} />
                <Description description={`No doubt, the cost of studying in the US is much higher due to the cost of living and other factors. If you follow your dreams, there are a lot of options like scholarship, part-time work, job, assistantship, and Education loans. Now, education loans are easy to avail for students, which reduces the burden of paying high fees.`} />
            </div>
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <PointWithCheck description={<div className='font-bold'>Types of Education Loans for Studying in the US</div>} />
                <p className='font-bold md:text-sm text-xs'>→ Government Loans:</p>
                <Description description='Government loans are a good option for students because of a longer repayment period, a lower interest rate, and a moratorium period means during studying, no worry about paying EMI.' />
                <p className='font-bold md:text-sm text-xs'>→ Private Bank Loan:</p>
                <Description description='The benefits of private loans are that the private bank company offers quick approval, but at a slightly higher interest rate.' />
                <p className='font-bold md:text-sm text-xs'>→ NBFC Education Loan:</p>
                <Description description='Non-banking financial companies help in faster processing with more flexibility in terms of eligibility and customized repayment plans.' />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Scholarships' description='' />
                <Description description='Many organizations and institutions offer scholarships to promote global equality and help students access opportunities to study in the USA.' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='Here are the top 3 scholarships for Indian students to study in the US:' />
                    <p className='font-bold md:text-sm text-xs'>→ Fulbright Scholarships:</p>
                    <Description description={`The scholarship is fully funded for master’s and Ph.D. programs.`} />
                    <p className='font-bold md:text-sm text-xs'>→ Hubert H. Humphrey Fellowship Program:</p>
                    <Description description='The scholarship financially helps Indian citizens with at least 5 years of work experience.' />
                    <p className='font-bold md:text-sm text-xs'>→ Tata Cornell Scholarship:</p>
                    <Description description={`The scholarship benefits Indian students, which pursuing bachelor's degrees in the US. The scholarship offers tuition, fees, living expenses, and travel costs.`} />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<div className='font-bold'>College/ University Scholarships</div>} />
                    <Description description={`Many institutions offer merit-based scholarships. You can check individual university websites, so you get a better idea of the university-specific scholarships.`} />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={<div className='font-bold'>Private Organizations</div>} />
                    <Description description={`Platforms like Bold.org and Scholarship here the list various scholarships for international students.`} />
                    <p className='font-bold md:text-sm text-xs'>→ The BHW Scholarship:</p>
                    <Description description={`Financial aid for only women students who have received an offer for admission in the USA for a master’s or bachelor’s degree. The scholarship offers a $ 3000 educational grant for one time.`} />
                    <p className='font-bold md:text-sm text-xs'>→ Aga Khan Foundation International Scholarship:</p>
                    <Description description='It is applicable for students who belong to developing countries and underdeveloped countries, for the master’s program. The scholarship offers tuition fees and daily living expenses.' />
                </div>
                <CTAButton description='Insights on Scholarships Resource Page' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/usa'} />
            </div>
        </div>
    )
}
