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
                    name: 'DAAD Scholarships',
                    feature: 'Monthly stipend (€992–€1,300), travel allowance, health insurance, language course fees, family benefits',
                    eligibility: "Bachelor's, Master's, PhD"
                },
                {
                    name: 'Erasmus+',
                    feature: 'Monthly stipend (€300–€450), travel grants, tuition fee waivers',
                    eligibility: "Bachelor's, Master's, PhD"
                },
                {
                    name: 'Deutschlandstipendium',
                    feature: 'Monthly stipend of €300, awarded based on merit and need',
                    eligibility: "Bachelor's, Master's"
                },
            ],
        },
        {
            category: 'Private Funded Scholarships',
            rows: [
                {
                    name: 'Heinrich Böll Foundation Scholarships',
                    feature: 'Monthly stipend (€850–€1,200), research allowances, family support',
                    eligibility: "Master's, PhD"
                },
                {
                    name: 'Konrad-Adenauer-Stiftung Scholarships',
                    feature: 'Monthly stipend (€850), health insurance, travel allowance, language courses',
                    eligibility: "Master's, PhD"
                },
                {
                    name: 'Friedrich Ebert Stiftung Scholarships',
                    feature: 'Monthly stipend up to €1,350, health insurance, family allowance',
                    eligibility: "Bachelor's, Master's, PhD"
                },
            ],
        },
        {
            category: 'University-Specific Scholarships',
            rows: [
                {
                    name: 'Goethe Goes Global Scholarship',
                    feature: 'Monthly stipend (€1,000), mentorship, and research opportunities',
                    eligibility: "Master's"
                },
                {
                    name: 'KLU Merit-Based Scholarships',
                    feature: 'Tuition fee waivers (25%–100%), based on academic excellence',
                    eligibility: "Bachelor's, Master's"
                },
                {
                    name: 'CBS International Business School Scholarships',
                    feature: 'Tuition fee reductions, merit-based awards',
                    eligibility: "Bachelor's, Master's"
                },
            ],
        },
    ];
    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Scholarships and ' title=' Financial Aid' />
            <Description description='Now, as you’ve reviewed these costs, you might be wondering how to lighten your financial load. One effective way is to apply for scholarships. When it comes to studying in Germany, many scholarships are available for Indian students.' />
            <TableContainer className='!rounded-none' component={Paper}>
                <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                    <TableHead className='border-b-[10px] border-white'>
                        <TableRow sx={{ backgroundColor: '#640075' }}>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center md:text-sm text-xs'>Scholarship</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center md:text-sm text-xs'>Key Feature</TableCell>
                            <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-center md:text-sm text-xs'>Eligibility Criteria</TableCell>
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
                                        <TableCell sx={{ border: '1px solid black' }} className='w-1/3 md:text-sm text-xs'>{row.eligibility}</TableCell>
                                    </TableRow>
                                ))}
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <CTAButton description='Get More Insights on Scholarships' buttonText='Check our Scholarships' onClick={() => window.location.href = '/scholarships/germany'} />
        </div>
    )
}
