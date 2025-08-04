import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';
import Description from '@/components/services/scholarship/(country-scholarships)/common/Description'
import DescriptionToTitle from '@/components/services/scholarship/(country-scholarships)/common/DescriptionToTitle'
import PointWithCheck from '@/components/services/scholarship/(country-scholarships)/common/PointWithCheck';
import TitleToDescription from '@/components/services/scholarship/(country-scholarships)/common/TitleToDescription';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useState } from 'react'

export default function Tax() {
    const tableData = [
        {
            university: 'Trinity College Dublin ',
            fees: <div>€10,000 - €45,000 (UG Courses)  <br />
                €7,000 - €49,000 (PG Courses) </div>,
        },
        {
            university: 'Trinity College Dublin',
            fees: <div>
                €10,000 - €45,000 (UG Courses)   <br />
                €7,000 - €49,000 (PG Courses)
            </div>,
        },
        {
            university: 'University of Galway ',
            fees: <div>
                €12,750 - €31,000 (For UG Courses)  <br />
                €13,250 - €15,000 (For PG Courses)
            </div>,
        },
        {
            university: 'Dublin City University ',
            fees: <div>
                €10,800 - €12,600 (For UG Courses)  <br />
                €9,425 (For PG Courses)
            </div>,
        },
        {
            university: 'University of Limerick ',
            fees: <div>
                €5,000 - €45,000 (For UG Courses) <br />
                €6,000 - €40,000 (For PG Courses)
            </div>,
        },
    ];
    const tableData2 = [
        {
            university: 'Technological University Dublin',
            fees: '€10,500-€12,500',
        },
        {
            university: 'Maynooth University',
            fees: '€12,000-€14,500',
        },
        {
            university: 'Munster Technological University',
            fees: '€9,950-€11,500',
        },
        {
            university: 'Atlantic Technological University',
            fees: '€9,500-€11,000',
        },
        {
            university: 'South East Technological University',
            fees: '€9,500-€12,000',
        },
    ];

    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const getPrizeFromUrl = () => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname; // e.g., "/forex-card"
            const segments = path.split('/').filter(segment => segment); // Split and remove empty segments
            return segments[segments.length - 1] || 'fallback-prize'; // Return last segment or fallback
        }
        return 'fallback-prize'; // Fallback for server-side rendering
    };

    return (
        <div className='flex flex-col gap-6 py-12 lg:px-20 px-4'>
            <DescriptionToTitle description='Tax ' title=' While Working' />
            <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                <Description description='International students working part-time in Ireland have to pay taxes on the money they earn. Taxes are taken directly from your wages through the Pay As You Earn (PAYE) system. The basic tax rate is 20% for income up to €44,000 per year, and 40% for anything above that. However, most students don’t earn enough to be taxed at the higher rate. ' />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of Ireland' description='Tuition Fees in ' />
                <Description description='This table lists tuition fees for top universities in Ireland for undergraduate and postgraduate programs: ' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University', 'Fees Range (€)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.university}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.fees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in Ireland' description=' Affordable Universities' />
                <Description description='Here are tuition costs at Ireland’s affordable universities for various programs:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University', 'Fees Range (€)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData2.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.university}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.fees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Choose EpiCred ' description=' for Your Education Loan' />
                <Description description='To meet these expenses, most of the students take education loans. Now, many students face challenges while they try to take an education loan. This is completely normal, as dealing with something new and trying to understand various terms and conditions can feel overwhelming. That’s exactly where EpiCred comes in to support you. We are already partnered with many banks and NBFCs such as SBI, Avanse, IDFC First Bank, Auxilo, Credila, and many more. We will help you find the best education loan for you based on your profile. Additionally, we will take care of everything from the documentation to disbursement, and you do not even need to spend a single penny for this. Our loan advisors will be helping you with every step.' />
                <CTAButton description='Need Help with Education Loan? Click Here' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Tips to Manage ' description=' and Reduce Study Costs' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Look for scholarships offered by universities, governments, or private organizations. These can significantly reduce tuition fees and even cover living expenses. "} />
                    <PointWithCheck description={"Consider studying in cities or institutions with lower living costs. Sometimes, smaller towns offer the same quality of education at a much lower expense. "} />
                    <PointWithCheck description={"Track your expenses and make a monthly budget for essentials like rent, groceries, transport, and entertainment to avoid overspending. "} />
                    <PointWithCheck description={"Take up part-time jobs or internships during your studies. In many countries, international students are allowed to work a certain number of hours per week to support themselves. "} />
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="cost-of-study-ireland"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}
