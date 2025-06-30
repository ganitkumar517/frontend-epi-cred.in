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
                    name: 'Eiffel Excellence Scholarship Program ',
                    feature: 'Fully funded scholarship ',
                },
                {
                    name: 'Charpak Scholarship Program ',
                    feature: 'Designated three types of grants',
                },
                {
                    name: 'Raman–Charpak Fellowship ',
                    feature: 'Fellowship of 1500 Euros per month to meet daily expenses ',
                },
            ],
        },
        {
            category: 'Non-Government Scholarships',
            rows: [
                {
                    name: 'Fellowship of 1500 Euros per month to meet daily expenses ',
                    feature: 'Endowment of INR 25 lakhs ',
                },
            ],
        },
        {
            category: 'University Specific Scholarships',
            rows: [
                {
                    name: 'Grenoble INP Foundation Scholarship ',
                    feature: 'You get €5,000 per semester ',
                },
                {
                    name: 'Émile Boutmy Scholarship ',
                    feature: 'You can get upto €12,200 ',
                },
                {
                    name: 'ENS International Selection Scholarships ',
                    feature: 'Specially for young students ',
                },
                {
                    name: 'HEC Paris Scholarships ',
                    feature: 'For MBA students ',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12'>
            <TitleToDescription title='Types of Scholarships ' description=' Available in France' />
            <Description description='There are three main categories of scholarships, and they are further divided into merit-based and need-based. Each scholarship has different eligibility criteria, so make sure to check them carefully to avoid confusion. These three main categories are:' />
            <ColorCard data={[
                {
                    title: 'Government Scholarships',
                    description: 'These are offered by the government to attract global talent. '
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
            <Description description='Let’s understand them one by one with some popular options: ' />
        </div>
    )
}
