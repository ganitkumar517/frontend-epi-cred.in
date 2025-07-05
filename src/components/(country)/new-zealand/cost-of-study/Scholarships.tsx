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
                    name: 'New Zealand Excellence Awards',
                    feature: 'You get partial fee waiver',
                },
                {
                    name: 'Commonwealth Scholarships (NZ)',
                    feature: 'Fully funded scholarship',
                },
                {
                    name: 'Manaaki New Zealand Scholarships',
                    feature: 'Fully funded scholarship',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: 'Inlaks Shivdasani Foundation Scholarship',
                    feature: 'You get stipend for living expenses',
                },
                {
                    name: 'KC Mahindra Scholarships for Postgraduate Studies Abroad',
                    feature: 'Substantial amount given to cover costs',
                },
                {
                    name: 'Aga Khan Foundation Scholarship',
                    feature: '50% grant and other half would be a loan',
                },
            ],
        },
        {
            category: 'University-Specific Scholarship',
            rows: [
                {
                    name: 'University of Auckland International Student Excellence Scholarship',
                    feature: 'You get stipend for living expenses',
                },
                {
                    name: 'University of Otago International Scholarships',
                    feature: 'You can get upto NZD 27,000 as a grant',
                },
                {
                    name: 'Victoria University of Wellington Tongarewa Scholarship',
                    feature: 'Offer substantial support to reduce tuition expenses',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Scholarships ' description=' and Financial Aid' />
            <Description description='Now that you have gone through these costs, you might be thinking about how to ease the financial burden. A great way to do this is to apply for scholarships. If you are planning to study in New Zealand, the good news is that there are many scholarship opportunities especially for Indian students.' />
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
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.name}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.feature}</TableCell>
                                    </TableRow>
                                ))}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/new-zealand'} />
        </div>
    )
}
