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
            university: 'University of Oxford',
            UG: '£27,285 - £36,065',
            PG: '£24,910 - £26,405 '
        },
        {
            university: 'University of Cambridge',
            UG: '£22,227 - £33,825',
            PG: '£24,960 - £33,342'
        },
        {
            university: 'Imperial College London',
            UG: '£31,170 - 31,750',
            PG: '£32,500'
        },
        {
            university: 'University College London',
            UG: '£21,260 - £31,270',
            PG: '£23,340 - £28,530'
        },
    ];
    const tableData2 = [
        {
            university: 'Leeds Beckett University',
            undergradFees: '£14,000',
        },
        {
            university: 'University of Cumbria',
            undergradFees: '£13,575',
        },
        {
            university: 'Liverpool Hope University',
            undergradFees: '£13,000',
        },
        {
            university: 'Wrexham University',
            undergradFees: '£12,500',
        },
        {
            university: 'University of Hull',
            undergradFees: '£12,000',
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
                <Description description='International students working part-time in the UK are usually required to pay Income Tax and National Insurance, just like UK residents. You only need to pay Income Tax if your monthly earnings are more than £1,048, based on the annual tax-free allowance of £12,570. National Insurance contributions apply if you earn over £242 in a week. If you earn less than these amounts, you won’t have to pay.' />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of UK' description='Tuition Fees in ' />
                <Description description='Below is an overview of tuition fees for undergraduate and graduate international students at some of the UK’s top universities. Fees vary widely depending on the program and level of study:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'UG', 'PG'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.UG}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.PG}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in UK' description=' Affordable Universities' />
                <Description description='Here’s a list of some affordable universities in the UK for international students, with tuition fees for both undergraduate and graduate programs. These options offer quality education at comparatively lower costs:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Lowest Fees'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.undergradFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Choose EpiCred ' description=' for Your Education Loan' />
                <Description description='To meet these expenses, most of the students take education loans. Now, many students face challenges while they try to take an education loan. This is because it is something new to them and understanding different terms and conditions can be exhausting. This is very common and that is where EpiCred can help you.' />
                <Description description='We are already partnered with many banks and NBFCs such as SBI, Avanse, IDFC First Bank, Auxilo, Credila, and many more. We will help you find the best education loan for you based on your profile. Additionally, we will take care of everything from the documentation to disbursement, and you do not even need to spend a single penny for this. Our loan advisors will be helping you with every step.' />
                <CTAButton description='Need Help with Education Loan? Click Here' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Tips to Manage ' description=' and Reduce Study Costs' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <p className='md:text-sm text-xs font-bold'>Budgeting Strategies</p>
                    <PointWithCheck description={"Track expenses, use budgeting apps, and avoid unnecessary purchases."} />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <p className='md:text-sm text-xs font-bold'>Affordable Cities and Colleges</p>
                    <PointWithCheck description={"Choose universities in provinces like Manitoba, Saskatchewan, or Nova Scotia for lower living and tuition costs."} />
                </div>
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <p className='md:text-sm text-xs font-bold'>Taking Advantage of Student Discounts</p>
                    <PointWithCheck description={"Use student cards to save on software, dining, travel, and entertainment."} />
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="cost-of-study-uk"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}
