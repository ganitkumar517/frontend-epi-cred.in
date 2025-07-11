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
                    name: 'Australia Award Scholarship',
                    feature: 'Fully funded, covers tuition, travel, living allowance & OSHC.',
                    level: 'Masters, PhD'
                },
                {
                    name: 'Destination Australia Scholarship',
                    feature: 'Yearly stipend of AUD 15,000/ year.',
                    level: 'Bachelor’s, Master’s'
                },
                {
                    name: 'Research Training Program',
                    feature: 'Stipend of AUD 33,511 to 552,352 per annum',
                    level: 'PhD, Research Degrees'
                },
            ],
        },
        {
            category: 'Private Scholarship',
            rows: [
                {
                    name: 'Rotary Peace Fellowship',
                    feature: 'Full tuition fees, accommodation, travel, etc',
                    level: 'Masters'
                },
                {
                    name: 'Westpac Future Leaders',
                    feature: 'Up to AUD 120,000 over 2-3 years.',
                    level: 'Masters'
                },
                {
                    name: 'Macquarie University Early Acceptance',
                    feature: 'Annual Stipend AUD 10,000.',
                    level: 'Bachelors, Masters'
                },
            ],
        },
        {
            category: 'University-Specific Scholarship',
            rows: [
                {
                    name: 'University of Melbourne Graduate Research Scholarships',
                    feature: 'Full fee offset, living allowance AUD 34,400/year, relocation grant, OSHC',
                    level: 'PhD, Graduate, Research'
                },
                {
                    name: 'University of Sydney International Stipend Scholarship (USYDIS)',
                    feature: 'Stipend AUD 41,753/year, relocation allowance, tuition fee offset',
                    level: 'PhD, Research'
                },
                {
                    name: 'UNSW International Scholarships',
                    feature: 'Full/partial tuition fee scholarships, living allowances',
                    level: 'Bachelor’s, Master’s'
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
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center md:text-sm text-xs'>Scholarship</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center md:text-sm text-xs'>Main Feature</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center md:text-sm text-xs'>Main Feature</TableCell>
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
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.name}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.feature}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.level}</TableCell>
                                    </TableRow>
                                ))}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/australia'} />
        </div>
    )
}
