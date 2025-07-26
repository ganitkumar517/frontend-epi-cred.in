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
            university: 'Université PSL',
            averageAnnualFees: '€1,078',
        },
        {
            university: 'Institute Polytechnique de Paris',
            averageAnnualFees: '€15,100 - €27,900',
        },
        {
            university: 'Sorbonne University',
            averageAnnualFees: 'No tuition fee. You just need to pay some other charges like registration. This will cost around €243 a year',
        },
        {
            university: 'Université Paris-Saclay',
            averageAnnualFees: '€816',
        },
        {
            university: 'École Normale Supérieure de Lyon',
            averageAnnualFees: '€250 - €400',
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
                <PointWithCheck description={<span><span className='font-bold'>Taxable Threshold:</span> Many students do not pay income tax because their annual earnings from part-time work are often below the taxable threshold. For example, if you are under 25, you only need to declare your income if it exceeds €4,618 for the year (this threshold may be updated annually). </span>} />
                <PointWithCheck description={<span><span className='font-bold'>Tax Rates:</span> If your income exceeds the threshold, French income tax is progressive. For 2024, the first €10,225 is taxed at 0%, and higher amounts are taxed at increasing rates (11%, 30%, etc.)</span>} />
                <PointWithCheck description={<span><span className='font-bold'>Automatic Deductions:</span> Social Security contributions are automatically deducted from your salary. These contributions grant you access to French healthcare and other social benefits.</span>} />
                <PointWithCheck description={<span><span className='font-bold'>Net Pay:</span> After these deductions (about 20% of your gross salary), you receive your net pay.</span>} />
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' Top Universities of France' description='Tuition Fees in ' />
                <Description description='Here is a quick look at what tuition fees you can expect at some of the top universities in France:' />
                <TableContainer className='!rounded-none' component={Paper}>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['University', 'Average Annual Fees Range (€)'].map(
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
                                    <TableCell sx={{ border: '1px solid black' }}>{row.averageAnnualFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle title=' in France' description=' Affordable Universities' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='France is a great option for Indian students who want quality education, international exposure, and better career opportunities. The country is quite affordable, especially because most students study in public universities. These universities offer good education at fees that are similar to what you pay in Indian colleges. So, you don’t need to worry about spending a huge amount. All the universities we talked about above are budget-friendly and offer great value.' />
                </div>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle description='Choose EpiCred ' title=' for Your Education Loan' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <Description description='To meet these expenses, most students take education loans. Now, many students face challenges while they try to take an education loan. This is completely normal, as dealing with something new and trying to understand various terms and conditions can feel overwhelming. That’s exactly where EpiCred comes in to support you. We are already partnered with many banks and NBFCs such as SBI, Avanse, IDFC First Bank, Auxilo, Credila, and many more. We will help you find the best education loan for you based on your profile. Additionally, we will take care of everything from the documentation to disbursement, and at no extra cost to you. Our loan advisors will be helping you with every step.' />
                    <CTAButton description='Need Help with Education Loan? Click Here' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
                </div>
            </div>
            <div className='flex flex-col gap-6 mt-6'>
                <DescriptionToTitle description='Money-Saving Tips for ' title=' Students Studying Abroad ' />
                <div className='flex flex-col gap-4 p-6 rounded-2xl' style={{ background: 'linear-gradient(90deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }}>
                    <PointWithCheck description={"Research scholarship options offered by the French government or universities"} />
                    <PointWithCheck description={"Eating out regularly can be expensive. Buy groceries and cook at home to save a lot each month."} />
                    <PointWithCheck description={"Apply for a student travel pass to save on public transport in your city."} />
                    <PointWithCheck description={"Work part-time during your studies (up to 964 hours a year in France) to support daily expenses."} />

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
