import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Scholarships() {
    const tableData = [
        {
            category: 'Government Scholarships',
            rows: [
                {
                    name: 'Banting Postdoctoral Fellowship',
                    feature: 'A stipend of CAD 70,000 per year',
                },
                {
                    name: 'Canadian Commonwealth Scholarship and Fellowship Plan',
                    feature: 'Covers all tuition fees at the Canadian host university',
                },
                {
                    name: 'Ontario Trillium Scholarship',
                    feature: 'Full tuition fees coverage',
                },
                {
                    name: 'Vanier Canada Graduate Scholarships',
                    feature: 'CAD 50,000 per year for three years',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'University of Toronto: Lester B. Pearson International Scholarship',
                    feature: 'Full residence support for 4 years',
                },
                {
                    name: 'McGill University: Entrance Scholarships',
                    feature: 'CAD 3,000–12,000 per year for up to 4 years',
                },
                {
                    name: 'York University: Global Leader of Tomorrow Scholarships',
                    feature: 'You can get up to CAD 80,000 as award',
                },
                {
                    name: 'Carleton University: Prestige Scholarships',
                    feature: 'Covers tuition fees',
                },
            ],
        },
        {
            category: 'Private and NGO-funded Scholarships',
            rows: [
                {
                    name: 'Inlaks Shivdasani Foundation Scholarship',
                    feature: 'Covers living expenses and travel allowance',
                },
                {
                    name: 'KC Mahindra Scholarships for Post-Graduate Studies Abroad',
                    feature: 'Interest-free loan scholarship',
                },
                {
                    name: 'JN Tata Endowment for Higher Education',
                    feature: 'Partial travel grants or gift scholarships for top applicants',
                },
                {
                    name: 'Narotam Sekhsaria Scholarship',
                    feature: 'Interest-free loan of up to INR 20 lakhs',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Scholarships ' description=' and Financial Aid' />
            <Description description='One good way to ease this heavy financial burden is that you also apply for some financial aid as this will save you a great amount. Let’s see what options are available.' />
            <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                    <TableHead className='border-b-[10px] border-white'>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center md:text-sm text-xs'>Scholarship</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center md:text-sm text-xs'>Main Feature</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {tableData.map((section) => (
                            <React.Fragment key={section.category}>
                                <TableRow>
                                    <TableCell colSpan={3} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {section.category}
                                    </TableCell>
                                </TableRow>
                                {section.rows.map((row, index) => (
                                    <TableRow
                                        key={row.name}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 md:text-sm text-xs'>{row.name}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='w-1/2 md:text-sm text-xs'>{row.feature}</TableCell>
                                    </TableRow>
                                ))}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/canada'} />
        </div>
    )
}
