import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'
import TitleToDescription from '../common/TitleToDescription';
import Description from '../common/Description';
import ColorCard from '../common/ColorCard';

export default function Types() {
    const tableData = [
        {
            category: 'Government Scholarships',
            rows: [
                {
                    name: 'Fulbright-Nehru Master’s Fellowships',
                    feature: 'Funding for tuition and related academic fees',
                },
                {
                    name: 'Inlaks Shivdasani Foundation Scholarships',
                    feature: 'Tuition fees and stipend for living expenses',
                },
                {
                    name: 'Hubert H. Humphrey Fellowship Program',
                    feature: 'Monthly stipend and one time setting in allowance as well',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: 'The BHW Scholarship',
                    feature: 'A single payment of is $3,000',
                },
                {
                    name: 'Aga Khan Foundation International Scholarship Programme',
                    feature: 'Tuition fees and daily living expenses',
                },
                {
                    name: 'Asian Women in Business Scholarship Fund',
                    feature: 'An award of $2500',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'Stanford Reliance Dhirubhai Fellowship',
                    feature: 'Around 80% of the tuition fees',
                },
                {
                    name: 'Yale University Scholarships',
                    feature: 'May cover full tuition fees and living expense',
                },
                {
                    name: 'Illinois Wesleyan University International Student Scholarships',
                    feature: 'Scholarships range from $16,000 to $30,000 per year',
                },
                {
                    name: 'Tata Scholarship at Cornell University',
                    feature: 'Covers cost of attendance for the duration of your undergraduate studies',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Types of Scholarships ' description='Available in the US' />
            <Description description='There are three main categories of scholarships, and they are further divided into merit-based and need-based. All the scholarships have different eligibility criteria, and you must check this so there is no state of perplexity. These three main categories are:' />
            <ColorCard data={[
                {
                    title: 'Government-funded Scholarships',
                    description: 'These are offered by the US government to attract global talent.'
                },
                {
                    title: 'Non-Government Scholarships',
                    description: 'These are provided by private organizations.'
                },
                {
                    title: 'University Specific Scholarships',
                    description: 'Many universities offer entrance scholarships, merit-based aid, and need-based financial support.'
                }
            ]} />
            <div>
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
            </div>
            <Description description='Let’s understand them one by one with some popular options' />
        </div>
    )
}
