import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React from 'react'

export default function Scholarships() {
    const tableData = [
        {
            category: 'Scholarships',
            rows: [
                {
                    name: 'Eiffel Excellence Scholarship Program',
                    feature: 'Fully funded scholarship',
                },
                {
                    name: 'Charpak Scholarship Program',
                    feature: 'Fully funded scholarship',
                },
                {
                    name: 'Raman–Charpak Fellowship',
                    feature: 'Fellowship of 1500 Euros per month to meet daily expenses',
                },
                {
                    name: 'Amba Dalmia Scholarship',
                    feature: 'Endowment of INR 25 lakhs',
                },
                {
                    name: 'HEC Paris Scholarships',
                    feature: 'For MBA students',
                },
                {
                    name: 'Grenoble INP Foundation Scholarship',
                    feature: 'You get €5,000 per semester',
                },
                {
                    name: 'Émile Boutmy Scholarship',
                    feature: 'You can get upto €12,200',
                },
                {
                    name: 'ENS International Selection Scholarships',
                    feature: 'Specially for young students',
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <TitleToDescription title='Scholarships ' description=' and Financial Aid' />
            <Description description='Now, as you have gone through these costs, you must be wondering how you can ease your burden. One great idea is to apply for scholarships. If we talk about studies in France, a lot of scholarships are available for Indian students. These scholarships will help you reduce the financial burden, and you will be able to focus more on your studies than to think about money. Below, we have mentioned some really helpful scholarships.' />
            <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center md:text-sm text-xs'>Scholarship</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-center md:text-sm text-xs'>Main Feature</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {tableData.map((section) => (
                            <React.Fragment key={section.category}>
                                {/* <TableRow>
                                    <TableCell colSpan={3} sx={{ backgroundColor: '#640075', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid black' }} className='md:text-sm text-xs'>
                                        {section.category}
                                    </TableCell>
                                </TableRow> */}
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
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/france'} />
        </div>
    )
}
