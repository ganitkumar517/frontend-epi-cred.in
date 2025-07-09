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
                    name: 'Government of Ireland International Education Scholarships',
                    feature: 'Fully funded, covers tuition, travel, living allowance & OSHC.',
                },
                {
                    name: 'Government of Ireland Postgraduate Scholarship Programme',
                    feature: 'Yearly stipend of AUD 15,000/ year.',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: 'Inlaks Shivdasani Foundation Scholarship',
                    feature: 'You receive a stipend for living expenses',
                },
                {
                    name: `Fulbright-Nehru Master's Fellowships`,
                    feature: 'Various expenses covered',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'Global Excellence Scholarships (UCD)',
                    feature: 'You may get full fee waiver',
                },
                {
                    name: 'Global Excellence Undergraduate & Postgraduate Scholarships (TCD)',
                    feature: '1-year scholarships valued between €3000 to €5000 each',
                },
                {
                    name: 'International Student Scholarships (University of Galway)',
                    feature: 'A large part of your tuition fees will be waived',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Scholarships ' description=' and Financial Aid' />
            <Description description='Studying in Australia can be expensive, but a wide range of scholarships and financial aid options are available to ease the burden. Many Australian universities, the government, and private organizations offer merit-based and need-based scholarships for international students. These can cover partial or full tuition fees, living expenses, and even travel costs. Here are some scholarships you can consider:' />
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
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/ireland'} />
        </div>
    )
}
