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
                    name: 'New Zealand Excellence Awards',
                    feature: 'You get partial fee waiver',
                },
                {
                    name: 'Commonwealth Scholarships (NZ)',
                    feature: 'Fully funded scholarship ',
                },
                {
                    name: 'Manaaki New Zealand Scholarships',
                    feature: 'Fully Funded Scholarship',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: 'Inlaks Shivdasani Foundation Scholarship ',
                    feature: 'You get stipend for living expenses ',
                },
                {
                    name: `KC Mahindra Scholarships for Postgraduate Studies Abroad `,
                    feature: 'Substantial amount given to cover costs ',
                },
                {
                    name: `Aga Khan Foundation Scholarship `,
                    feature: '50% grant and other half would be loan',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'University of Auckland International Student Excellence Scholarship ',
                    feature: 'You get to NZD 10,000 to pay tuition fees ',
                },
                {
                    name: 'University of Otago International Scholarships ',
                    feature: 'You can get upto NZD 27,000 as grant ',
                },
                {
                    name: 'Victoria University of Wellington Tongarewa Scholarship ',
                    feature: 'Substantial amount is given to cover fees ',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in New Zealand' />
            <Description description=' So, there are generally three main categories of scholarships, and they are further divided into merit-based and need-based. All the scholarships have different eligibility criteria, and you must check this so that there’s no confusion. These three main categories are:' />
            <ColorCard data={[
                {
                    title: 'Government Scholarships',
                    description: 'These are offered by the government to attract global talent.'
                },
                {
                    title: 'Non-Government Scholarships',
                    description: 'These are provided by private organizations or collaborations.'
                },
                {
                    title: 'University-Specific Scholarships',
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
            <Description description='Let us discuss each in more detail. ' />
        </div>
    )
}
