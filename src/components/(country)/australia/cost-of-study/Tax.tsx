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
            university: 'The University of Melbourne',
            undergradFees: '37,344 - 112,832',
        },
        {
            university: 'The University of Sydney ',
            undergradFees: '45,500 - 62,800',
        },
        {
            university: 'The University of New South Wales (UNSW Sydney)',
            undergradFees: '26,100 – 80.000',
        },
        {
            university: 'Australian National University',
            undergradFees: 'AUD 10,500 to AUD 33,000',
        },
        {
            university: 'Monash University',
            undergradFees: 'AUD 38,100 to AUD 87,700',
        },
    ];
    const tableData2 = [
        {
            university: 'University of Divinity',
            undergradFees: '14,000 - 16,806',
        },
        {
            university: 'University of Southern Queensland',
            undergradFees: '16,806 - 24,276',
        },
        {
            university: 'The University of Sunshine Coast',
            undergradFees: '22,409 - 26,144',
        },
        {
            university: 'The University of Queensland',
            undergradFees: '37,348 - 54,155',
        },
        {
            university: 'Griffith University',
            undergradFees: '29,214 - 40,169',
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
                <Description description='As an international student working in Australia, it’s important to understand your tax obligations. If you earn income while studying, your employer will withhold and pay tax to the Australian Taxation Office (ATO) on any amount you earn above AU$18,200 per year. Make sure to apply for a Tax File Number (TFN) to work legally and file your tax return at the end of the financial year.' />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of Australia' description='Tuition Fees in ' />
                <Description description='Here is a list of some of the top universities in Australia along with their estimated tuition fee ranges for international students:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Fee Range (AUD)'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.undergradFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in Australia' description=' Affordable Universities' />
                <Description description='Here are a few budget-friendly universities in Australia along with their typical tuition fee ranges:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University Name', 'Fee Range (AUD)'].map(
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
                onClickName="cost-of-study-canada"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}
