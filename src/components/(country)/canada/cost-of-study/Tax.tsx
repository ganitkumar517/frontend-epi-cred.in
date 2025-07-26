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
            university: 'University of Toronto',
            undergradFees: '$61,720 - $62,820',
            gradFees: '$23,940 - $24,990',
        },
        {
            university: 'McGill University',
            undergradFees: '$21,500 - $46,000',
            gradFees: '$18,240 - $29,780',
        },
        {
            university: 'University of British Columbia',
            undergradFees: '$42,843 - $47,189',
            gradFees: '$9,690 - $10,000',
        },
        {
            university: 'University of Alberta',
            undergradFees: '$33,968 - $36,000',
            gradFees: '$12,879 - $15,000',
        },
        {
            university: 'University of Waterloo',
            undergradFees: '$42,426 - $55,592',
            gradFees: '$4,830 - $15,392',
        },
    ];
    const tableData2 = [
        {
            university: 'University of Guelph',
            undergradFees: '$34,698 - $34,698',
            gradFees: '$13,121 - $17,983',
        },
        {
            university: 'Memorial University of Newfoundland',
            undergradFees: '$12,900 - $21,630',
            gradFees: '$3,222 - $4,833',
        },
        {
            university: 'Brandon University',
            undergradFees: '$16,284 - $18,231',
            gradFees: '$6,725 - $7,051',
        },
        {
            university: 'University of Northern British Columbia',
            undergradFees: '$3,713 - $3,890',
            gradFees: '$5,198 - $6,041',
        },
        {
            university: 'University of Calgary',
            undergradFees: '$28,460 - $32,450',
            gradFees: '$8,576 - $15,109',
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
                <Description description='International students in Canada are obligated to pay income tax, regardless of whether they earn income from part-time or summer jobs. Filing an income tax return is mandatory, whether the work is occasional, part-time, or full-time.' />
                <Description description={`You need to file a tax return if you owe income tax, receive a request from the Canada Revenue Agency (CRA) to file, or wish to claim benefits or credits such as GST/HST credits or tuition credits. Even if you don't owe taxes, filing a return allows you to access these benefits.`} />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of Canada' description='Tuition Fees in ' />
                <Description description='Below is an overview of tuition fees for undergraduate and graduate international students at some of Canada’s top universities. Fees vary widely depending on the program and level of study:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Fees (Undergrad Foreign) ', 'Fees (Graduate Foreign)'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.undergradFees}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>{row.gradFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in Canada' description=' Affordable Universities' />
                <Description description='Here’s a list of some affordable universities in Canada for international students, with tuition fees for both undergraduate and graduate programs. These options offer quality education at comparatively lower costs:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Fees (Undergrad Foreign) ', 'Fees (Graduate Foreign)'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.gradFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <TitleToDescription title='Choose EpiCred ' description=' for Your Education Loan' />
                <Description description='To meet these expenses most of the students take education loans. Now, many students face challenges while they try to take an education loan. This is because it is something new to them and understanding different terms and conditions can be exhausting. This is very common and that is where EpiCred can help you.' />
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
                onClickName="cost-of-study-canada"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}
